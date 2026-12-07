import { useNavigate } from 'react-router-dom';
import { Badge } from '@bosch-adux/adux-library-npm';
import { HREF_PREFIX } from '../api/config';

export default function RequestHeader({ requestData, loading, error }) {
  const navigate = useNavigate();

  const handleBack = (e) => {
    e?.preventDefault();
    const lastPage = sessionStorage.getItem('scc_sr_last_page') || '1';
    navigate(`/?page=${lastPage}`);
  };

  if (loading) return <div className='scc-request-header'><p style={{ color: 'var(--scc-muted)' }}>Loading...</p></div>;
  if (error) return <div className='scc-request-header'><p style={{ color: 'var(--scc-red)' }}>Error: {error}</p></div>;
  if (!requestData) return null;

  return (
    <div className='scc-request-header'>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, paddingLeft: 24 }}>
        <a
          href={`${HREF_PREFIX}/`}
          onClick={handleBack}
          style={{ color: '#003667', textDecoration: 'none', fontWeight: 600, whiteSpace: 'nowrap' }}
          title="Back to Sourcing Requests list"
        >
          Sourcing Request
        </a>
        <span style={{ color: '#D1D5DB' }}>/</span>
        <span style={{ marginLeft: 'auto' }}></span>
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, marginBottom: 20, paddingLeft: 24 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontWeight: 700, fontSize: 16, whiteSpace: 'nowrap' }}>
            {requestData.breadcrumbItem || requestData.id}
          </span>
          <span style={{ color: '#D1D5DB', margin: '0 4px' }}>—</span>
          <h1 className='scc-request-title'>
            {requestData.title || 'Sourcing Request'}
          </h1>
        </div>
        <a href='https://bosch-test.wescale.com/guided-procurement/#/activities' target='_blank' rel='noopener noreferrer' style={{ color: '#003667', textDecoration: 'none' }}>Open in My i-Buy Pro</a>
      </div>
    </div>
  );
}
