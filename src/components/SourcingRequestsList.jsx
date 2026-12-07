import { useState, useMemo, useEffect, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Table, Badge, Icon } from '@bosch-adux/adux-library-npm';
import BoschStripe from './BoschStripe';
import AppHeader from './AppHeader';
import { sourcingService } from '../api/services/sourcingService';
import { HREF_PREFIX } from '../api/config';

function exportToCSV(data, headers) {
  const csvRows = [];
  csvRows.push(headers.join(','));
  for (const row of data) {
    const values = headers.map(header => {
      let val = row[header] ?? '';
      val = String(val).replace(/"/g, '""');
      return `"${val}"`;
    });
    csvRows.push(values.join(','));
  }
  const blob = new Blob([csvRows.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `sourcing-requests-export-${new Date().toISOString().split('T')[0]}.csv`);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

export default function SourcingRequestsList() {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();

  const getInitialPage = () => {
    const fromUrl = searchParams.get('page');
    if (fromUrl) {
      const p = parseInt(fromUrl, 10);
      if (!isNaN(p) && p >= 1) return p;
    }
    const fromSession = sessionStorage.getItem('scc_sr_last_page');
    if (fromSession) {
      const p = parseInt(fromSession, 10);
      if (!isNaN(p) && p >= 1) return p;
    }
    return 1;
  };

  const [searchQuery, setSearchQuery] = useState('');
  const [supplierFilter, setSupplierFilter] = useState('');
  const [sortConfig, setSortConfig] = useState({ key: 'id', direction: 'desc' });
  const [currentPage, setCurrentPage] = useState(getInitialPage);
  const [srDataList, setSrDataList] = useState([]);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageLoading, setPageLoading] = useState(true);
  const [initialLoading, setInitialLoading] = useState(true);
  const [error, setError] = useState(null);
  const itemsPerPage = 10;
  const [jumpPageInput, setJumpPageInput] = useState('');
  const pageCacheRef = useRef(new Map());

  // Keep sessionStorage and URL query param in sync with currentPage
  useEffect(() => {
    sessionStorage.setItem('scc_sr_last_page', String(currentPage));
    const urlPage = parseInt(searchParams.get('page') || '1', 10);
    if (urlPage !== currentPage) {
      setSearchParams(prev => {
        const next = new URLSearchParams(prev);
        if (currentPage === 1) {
          next.delete('page');
        } else {
          next.set('page', String(currentPage));
        }
        return next;
      }, { replace: true });
    }
  }, [currentPage, searchParams, setSearchParams]);

  useEffect(() => {
    let active = true;

    async function loadPageData() {
      // Check cache first for instant page switching
      if (pageCacheRef.current.has(currentPage)) {
        const cached = pageCacheRef.current.get(currentPage);
        setSrDataList(cached.items);
        setTotalRecords(cached.total);
        setPageLoading(false);
        setInitialLoading(false);
        return;
      }

      setPageLoading(true);
      setError(null);

      try {
        const offset = (currentPage - 1) * itemsPerPage;
        const listResp = await sourcingService.fetchSourcingRequestsList({
          limit: itemsPerPage,
          offset,
        });

        if (!active) return;

        const rawResults = listResp.results || [];
        const total = listResp.total || rawResults.length;
        setTotalRecords(total);

        // Immediate placeholder or cached items
        const initialItems = rawResults.map(item => {
          const cachedDetail = sourcingService.getCachedDetail(item.reference);
          if (cachedDetail) {
            return sourcingService.transformEnrichedItem(item, cachedDetail);
          }
          return {
            uuid: item.reference,
            id: item.reference.slice(0, 8),
            leadingDisplayNumber: item.reference.slice(0, 8),
            title: 'Loading details...',
            supplier: '...',
            amount: '...',
            findings: 0,
            status: 'success',
            source: item.source || 'gp',
            rawStatus: item.status,
            firstSeenAt: item.first_seen_at,
            attachmentCount: item.attachment_count || 0,
            isEnriching: true,
          };
        });

        setSrDataList(initialItems);
        setPageLoading(false);
        setInitialLoading(false);

        // Concurrently enrich items with detail data (concurrency pool of 5)
        const workerCount = Math.min(5, rawResults.length);
        let idx = 0;
        const workers = Array.from({ length: workerCount }, async () => {
          while (idx < rawResults.length && active) {
            const currentIdx = idx++;
            const rawItem = rawResults[currentIdx];
            const enriched = await sourcingService.enrichItem(rawItem);
            if (!active) return;
            setSrDataList(prev => {
              const next = prev.map(p => p.uuid === enriched.uuid ? enriched : p);
              pageCacheRef.current.set(currentPage, { items: next, total });
              return next;
            });
          }
        });

        await Promise.all(workers);

        // Pre-fetch next page in the background for instant navigation
        if (active && currentPage < Math.ceil(total / itemsPerPage)) {
          setTimeout(async () => {
            try {
              const nextOffset = currentPage * itemsPerPage;
              const nextList = await sourcingService.fetchSourcingRequestsList({
                limit: itemsPerPage,
                offset: nextOffset,
              });
              for (const nextItem of (nextList.results || [])) {
                if (!sourcingService.getCachedDetail(nextItem.reference)) {
                  await sourcingService.enrichItem(nextItem);
                }
              }
            } catch {
              // Silent fail for background prefetch
            }
          }, 600);
        }
      } catch (err) {
        if (active) {
          setError(err.message);
          setPageLoading(false);
          setInitialLoading(false);
        }
      }
    }

    loadPageData();
    return () => { active = false; };
  }, [currentPage]);

  const uniqueSuppliers = useMemo(() => {
    const set = new Set();
    srDataList.forEach(sr => {
      if (sr.supplier && sr.supplier !== 'N/A' && sr.supplier !== '...' && sr.supplier.trim()) {
        set.add(sr.supplier.trim());
      }
    });
    return Array.from(set).sort();
  }, [srDataList]);

  const filteredAndSorted = useMemo(() => {
    let filtered = srDataList.filter(sr => {
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        const matchesGeneral = (
          String(sr.leadingDisplayNumber || sr.id).toLowerCase().includes(query) ||
          String(sr.title || '').toLowerCase().includes(query) ||
          String(sr.supplier || '').toLowerCase().includes(query) ||
          String(sr.buyingChannel || '').toLowerCase().includes(query) ||
          String(sr.uuid || '').toLowerCase().includes(query)
        );
        if (!matchesGeneral) return false;
      }

      if (supplierFilter) {
        const supQuery = supplierFilter.toLowerCase().trim();
        const matchesSupplier = String(sr.supplier || '').toLowerCase().includes(supQuery);
        if (!matchesSupplier) return false;
      }

      return true;
    });

    filtered.sort((a, b) => {
      let aVal = a[sortConfig.key] ?? '';
      let bVal = b[sortConfig.key] ?? '';
      
      const aNum = Number(aVal);
      const bNum = Number(bVal);
      if (!isNaN(aNum) && !isNaN(bNum)) {
        return sortConfig.direction === 'asc' ? aNum - bNum : bNum - aNum;
      }
      
      const comp = String(aVal).localeCompare(String(bVal));
      return sortConfig.direction === 'asc' ? comp : -comp;
    });

    return filtered;
  }, [srDataList, searchQuery, supplierFilter, sortConfig]);

  const totalPages = Math.max(1, Math.ceil(totalRecords / itemsPerPage));

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const handleExport = () => {
    const headers = ['Request Number', 'Title', 'Supplier', 'Amount', 'Buying Channel', 'SR Status', 'UUID'];
    const exportRows = filteredAndSorted.map(sr => ({
      'Request Number': sr.leadingDisplayNumber || sr.id,
      'Title': sr.title,
      'Supplier': sr.supplier,
      'Amount': sr.amount,
      'Buying Channel': sr.buyingChannel || '—',
      'SR Status': sr.rawStatus || (sr.findings > 0 ? `${sr.findings} finding${sr.findings > 1 ? 's' : ''}` : 'Clean'),
      'UUID': sr.uuid,
    }));
    exportToCSV(exportRows, headers);
  };

  const getPageNumbers = () => {
    if (totalPages <= 1) return [1];
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    // When near the start
    if (currentPage <= 4) {
      return [1, 2, 3, 4, 5, '...', totalPages];
    }
    // When near the end
    if (currentPage >= totalPages - 3) {
      return [1, '...', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
    }
    // In the middle
    return [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = getPageNumbers();

    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
        {/* First & Prev navigation */}
        <button
          type="button"
          className="scc-pagination-btn"
          disabled={currentPage === 1 || pageLoading}
          onClick={() => setCurrentPage(1)}
          title="First page"
          style={{ padding: '0 10px', height: 32 }}
        >
          <span style={{ fontSize: 13, fontWeight: 600 }}>« First</span>
        </button>

        <button
          type="button"
          className="scc-pagination-btn"
          disabled={currentPage === 1 || pageLoading}
          onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
          title="Previous page"
          style={{ padding: '0 10px', height: 32 }}
        >
          <span style={{ fontSize: 13, fontWeight: 600 }}>‹ Prev</span>
        </button>

        {/* Numbered Page Buttons */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
          {pages.map((page, idx) => {
            if (typeof page === 'number') {
              const isActive = currentPage === page;
              return (
                <button
                  type="button"
                  key={`page-${page}`}
                  className={`scc-pagination-btn ${isActive ? 'active' : ''}`}
                  disabled={pageLoading && isActive}
                  onClick={() => setCurrentPage(page)}
                  title={`Page ${page}`}
                  style={{
                    minWidth: 34,
                    height: 32,
                    padding: '0 8px',
                    fontWeight: isActive ? 700 : 600,
                  }}
                >
                  <span style={{ fontSize: 13, fontWeight: 'inherit', display: 'inline-block' }}>
                    {page}
                  </span>
                </button>
              );
            }
            return (
              <span
                key={`ellipsis-${idx}`}
                style={{
                  display: 'inline-block',
                  padding: '0 4px',
                  color: '#6B7280',
                  fontWeight: 700,
                  fontSize: 14,
                  userSelect: 'none',
                }}
              >
                …
              </span>
            );
          })}
        </div>

        {/* Next & Last navigation */}
        <button
          type="button"
          className="scc-pagination-btn"
          disabled={currentPage === totalPages || pageLoading}
          onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
          title="Next page"
          style={{ padding: '0 10px', height: 32 }}
        >
          <span style={{ fontSize: 13, fontWeight: 600 }}>Next ›</span>
        </button>

        <button
          type="button"
          className="scc-pagination-btn"
          disabled={currentPage === totalPages || pageLoading}
          onClick={() => setCurrentPage(totalPages)}
          title="Last page"
          style={{ padding: '0 10px', height: 32 }}
        >
          <span style={{ fontSize: 13, fontWeight: 600 }}>Last »</span>
        </button>

        {/* Quick Page Jump Input */}
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginLeft: 10 }}>
          <span style={{ fontSize: 12, color: 'var(--scc-muted)', whiteSpace: 'nowrap' }}>Page:</span>
          <input
            type="number"
            min="1"
            max={totalPages}
            placeholder={String(currentPage)}
            value={jumpPageInput}
            onChange={(e) => setJumpPageInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                const p = parseInt(jumpPageInput, 10);
                if (!isNaN(p) && p >= 1 && p <= totalPages) {
                  setCurrentPage(p);
                  setJumpPageInput('');
                }
              }
            }}
            style={{
              width: 50,
              height: 30,
              padding: '2px 4px',
              fontSize: 12,
              borderRadius: 4,
              border: '1px solid #D1D5DB',
              textAlign: 'center',
              color: '#1F2937',
              background: '#fff',
            }}
          />
          <button
            type="button"
            className="scc-pagination-btn"
            onClick={() => {
              const p = parseInt(jumpPageInput, 10);
              if (!isNaN(p) && p >= 1 && p <= totalPages) {
                setCurrentPage(p);
                setJumpPageInput('');
              }
            }}
            style={{
              height: 30,
              padding: '0 8px',
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            <span>Go</span>
          </button>
        </div>
      </div>
    );
  };

  const headers = ['Request Number', 'Title', 'Supplier', 'Amount', 'Buying Channel', 'SR Status'];

  const rows = filteredAndSorted.map((sr) => ({
    rowVariant: 'default',
    className: sr.status === 'error' ? 'scc-row-error' : 'scc-row-success',
    cells: [
      <a
        key={`sr-${sr.uuid}`}
        href={`${HREF_PREFIX}/sr/${sr.uuid}`}
        onClick={(e) => {
          e.preventDefault();
          sessionStorage.setItem('scc_sr_last_page', String(currentPage));
          navigate(`/sr/${sr.uuid}`);
        }}
        style={{
          color: 'var(--scc-blue)',
          textDecoration: 'none',
          fontWeight: 600,
        }}
        title={`UUID: ${sr.uuid}`}
      >
        {sr.leadingDisplayNumber || sr.id}
      </a>,
      <span key={`title-${sr.uuid}`} title={sr.title}>
        {sr.isEnriching ? (
          <span className="scc-skeleton-bar" style={{ width: '80%', maxWidth: 220 }} />
        ) : (
          sr.title
        )}
      </span>,
      <span key={`sup-${sr.uuid}`}>
        {sr.isEnriching ? (
          <span className="scc-skeleton-bar" style={{ width: '70%', maxWidth: 130 }} />
        ) : (
          sr.supplier
        )}
      </span>,
      <strong key={`amt-${sr.uuid}`}>
        {sr.isEnriching ? (
          <span className="scc-skeleton-bar" style={{ width: '60%', maxWidth: 85 }} />
        ) : (
          sr.amount
        )}
      </strong>,
      <span key={`bc-${sr.uuid}`} title={sr.buyingChannel || '—'}>
        {sr.isEnriching ? (
          <span className="scc-skeleton-bar" style={{ width: '60%', maxWidth: 100 }} />
        ) : (
          sr.buyingChannel || '—'
        )}
      </span>,
      <div key={`status-${sr.uuid}`} style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
        {sr.status === 'error' ? (
          <Icon iconName="alert" isUiIcon />
        ) : (
          <Icon iconName="accept" isUiIcon />
        )}
        <Badge
          type={sr.status === 'success' ? 'success' : 'error'}
          size="s"
          label={sr.rawStatus || (sr.findings > 0 ? `${sr.findings} finding${sr.findings > 1 ? 's' : ''}` : 'Clean')}
        >
          {sr.rawStatus || (sr.findings > 0 ? `${sr.findings} finding${sr.findings > 1 ? 's' : ''}` : 'Clean')}
        </Badge>
      </div>,
    ],
  }));

  const startRecord = totalRecords > 0 ? (currentPage - 1) * itemsPerPage + 1 : 0;
  const endRecord = Math.min(currentPage * itemsPerPage, totalRecords);

  return (
    <div>
      <BoschStripe />
      <AppHeader notifications={[]} hasUnread={false} markAllRead={() => {}} />
      <div style={{ padding: '24px', maxWidth: 1400, margin: '0 auto' }}>
        <div className="scc-table-header-row" style={{ justifyContent: 'flex-end' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
            <input
              type="text"
              className="scc-search-input"
              placeholder="🔍 Search Request Number, Title..."
              value={searchQuery}
              onChange={handleSearchChange}
              style={{ width: 250 }}
            />
            <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center' }}>
              <input
                type="text"
                list="scc-supplier-options"
                className="scc-search-input"
                placeholder="🏢 Filter Supplier..."
                value={supplierFilter}
                onChange={(e) => setSupplierFilter(e.target.value)}
                style={{ width: 210, paddingRight: supplierFilter ? 26 : 12 }}
              />
              <datalist id="scc-supplier-options">
                {uniqueSuppliers.map(sup => (
                  <option key={sup} value={sup} />
                ))}
              </datalist>
              {supplierFilter && (
                <button
                  type="button"
                  onClick={() => setSupplierFilter('')}
                  title="Clear supplier filter"
                  style={{
                    position: 'absolute',
                    right: 8,
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    color: '#6B7280',
                    fontSize: 14,
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  ✕
                </button>
              )}
            </div>
            <button
              type="button"
              onClick={handleExport}
              className="scc-export-btn"
              title="Export sourcing requests list to CSV"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                height: 32,
                padding: '0 14px',
                fontSize: 13,
                fontWeight: 600,
                color: '#003667',
                background: '#ffffff',
                border: '1px solid #D1D5DB',
                borderRadius: 4,
                cursor: 'pointer',
              }}
            >
              <span style={{ fontSize: 13, fontWeight: 600, color: '#003667', display: 'inline-block' }}>
                Export CSV
              </span>
            </button>
          </div>
        </div>

        {initialLoading && srDataList.length === 0 ? (
          <div style={{ padding: '48px 0', textAlign: 'center', color: 'var(--scc-muted)' }}>
            <p style={{ fontSize: 15, fontWeight: 500 }}>Loading sourcing requests and details...</p>
          </div>
        ) : error ? (
          <div style={{ padding: '24px', color: 'var(--scc-red)', backgroundColor: '#FEE2E2', borderRadius: 4, marginTop: 16 }}>
            <p style={{ margin: 0, fontWeight: 600 }}>Error loading sourcing requests: {error}</p>
          </div>
        ) : (
          <div style={{ position: 'relative' }}>
            {pageLoading && (
              <div style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 48,
                background: 'rgba(255, 255, 255, 0.65)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                borderRadius: 4,
              }}>
                <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--scc-blue)' }}>Loading page {currentPage}...</span>
              </div>
            )}
            <Table
              className="scc-sr-table"
              headers={headers}
              rows={rows}
              ariaLabel="Sourcing Requests List"
              caption="List of active sourcing requests"
            />
            <div className="scc-table-footer">
              {renderPagination()}
              <span>
                Showing {startRecord}–{endRecord} of {totalRecords} requests
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
