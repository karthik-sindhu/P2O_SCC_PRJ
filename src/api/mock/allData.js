export default {
  "30890001": {
    request: {
      title: "Precision linear guideways & rail sets — pilot line retrofit",
      breadcrumbModule: "Approval inbox",
      breadcrumbItem: "30890001",
      email: "mailto:duraisamy.karthik@in.bosch.com?subject=30890001%20-%20Technical%20Clarification%20Request",
      requestData: [
        { "label": "TOTAL ESTIMATED PRICE", "value": "486,400.00 EUR" },
        { "label": "Business unit", "value": "Power Solutions — Plant Feuerbach" },
        { "label": "Department", "value": "Manufacturing Engineering (MFE3)" },
        { "label": "Material group", "value": "MG 4412 — Mechanical drive components" },
        { "label": "Proposed supplier", "value": "Lindmark Präzision GmbH" },
        { "label": "Technical Contact", "value": "Karthik Duraisamy (BD/PTD-TAF7)" },
        { "label": "Preference of request", "value": "Qualitative aspects (e.g., price negotiation, contracts)" },
        { "label": "Procurement type", "value": "Standard order" },
        { "label": "Order type", "value": "Service" },
        { "label": "Recurring demand", "value": "Yes, this is a recurring demand" },
        { "label": "Quotation deadline", "value": "15.11.2026" },
        { "label": "Long Description", "value": "Software Inc. Customization and Hosting" },
        { "label": "Preferred delivery date", "value": "16.11.2026" },
        { "label": "Existing contract", "value": "No" },
        { "label": "NDA necessity", "value": "Yes" },
        { "label": "Q-relevance", "value": "Yes" },
        { "label": "Quality risk level", "value": "Risk level C" },
        { "label": "Outsourcing", "value": "No" },
        { "label": "Internal note", "value": "" },
        { "label": "Country", "value": "Germany (DE)" },
        { "label": "Company Code", "value": "3081" },
        { "label": "Plant", "value": "Wernau (3730)" },
        { "label": "Purchasing Organization", "value": "GS i-Buy Z100 (Z100)" }
      ],
      justification: "Sole-source proposal: existing rail geometry on the pilot line was co-developed with Lindmark. Requester states a change of supplier would require re-qualification of the axis (estimated eight weeks) ahead of the November SOP gate."
    },
    checks: [
      { "name": "Compliance & risk check", "status": "error", "statusText": "1 finding", "evidence": "Single-source justification is attached but not countersigned by the department head." },
      { "name": "Material group check", "status": "success", "statusText": "Aligned", "evidence": "MG 4412 matches the strategic classification for linear motion components." },
      { "name": "Contract check", "status": "success", "statusText": "Coverage available, unused", "evidence": "FA-2024-118 covers 82% of the scope; 1.94 M EUR capacity remains." },
      { "name": "Duplicate demand check", "status": "success", "statusText": "No duplicates", "evidence": "No overlapping request was found across divisions in the last 60 days." },
      { "name": "Order pattern check", "status": "warning", "statusText": "Unusual", "evidence": "This is the third order to the same supplier within six weeks, each just below the tender threshold." }
    ],
    aiAnalysis: [
      { "title": "Spend analysis & classification", "content": "Classify the item to MG 4412. Show divisional spend of 6.1 M EUR over the last 12 months...", "status": "High confidence", "badgeType": "success" },
      { "title": "Contract usage analysis", "content": "Show that framework agreement FA-2024-118 covers 82%...", "status": "Action available", "badgeType": "warning" },
      { "title": "Price benchmarking & market intelligence", "content": "Compare the quoted 1,216 EUR per unit with the weighted average of 1,092 EUR...", "status": "Deviation +11.4%", "badgeType": "error" },
      { "title": "Supplier analysis & consolidation", "content": "Describe Lindmark as a preferred supplier with low risk...", "status": "Consolidation case", "badgeType": "warning" },
      { "title": "Competitive analysis (i-Source)", "content": "Show that historical tenders averaged four bidders...", "status": "Strategy proposed", "badgeType": "warning" },
      { "title": "Specification optimization", "content": "Explain that the requested corrosion coating exceeds the internal standard...", "status": "Consulting input", "badgeType": "success" }
    ],
    scorecard: [
      { "label": "Cost impact", "assessment": "Potentially overpriced", "score": 42, "status": "error", "statusLabel": "Red", "evidence": "Price deviation of 11.4% against weighted average benchmark." },
      { "label": "Compliance", "assessment": "Attention required", "score": 64, "status": "warning", "statusLabel": "Yellow", "evidence": "Single-source justification not countersigned by department head." },
      { "label": "Supplier risk", "assessment": "Low", "score": 86, "status": "success", "statusLabel": "Green", "evidence": "Lindmark is a preferred supplier with strong performance history." },
      { "label": "Savings potential", "assessment": "8–12% · ~48 k EUR", "score": 55, "status": "warning", "statusLabel": "Yellow", "evidence": "Contract application and bundling offer near-term savings opportunity." },
      { "label": "Bundling potential", "assessment": "3 demands · 1.2 M EUR", "score": 71, "status": "success", "statusLabel": "Green", "evidence": "Bamberg, Homburg, and pilot line demands can be consolidated." }
    ],
    contracts: [
      { "id": "FA-2024-118", "supplier": "Lindmark Präzision", "capacity": "1.94 M EUR", "coverage": "82%" },
      { "id": "FA-2023-402", "supplier": "Group linear motion", "capacity": "640 k EUR", "coverage": "Alternative supplier available" }
    ],
    timeline: [
      { "time": "2026-01-15 09:32", "description": "Sourcing request submitted", "icon": "ui-ic-document" },
      { "time": "2026-01-15 09:33", "description": "AI analysis and scorecard generated", "icon": "ui-ic-sparkle" },
      { "time": "2026-01-15 09:34", "description": "Controller Simon Brandt notified", "icon": "ui-ic-bell" },
      { "time": "2026-01-15 10:15", "description": "Questionnaire sent to technical contact", "icon": "ui-ic-mail" }
    ],
    questions: [
      { "question": "Is re-qualification of the axis genuinely required, or can existing rails be refurbished and re-certified?" },
      { "question": "Can the delivery date be moved by three weeks to allow a limited three-bidder tender?" },
      { "question": "Is the specified corrosion coating a functional requirement or a preference that can be relaxed?" },
      { "question": "Are the Bamberg and Homburg demands technically identical to the pilot line specification?" }
    ],
    technicalContactEmail: "duraisamy.karthik@in.bosch.com",
    aiSummary: "<strong>Request 30890001:</strong> Qualitative procurement under MG 4412 (Mechanical drive components) for 486,400.00 EUR to Lindmark Präzision GmbH — precision linear guideways for pilot line retrofit, Power Solutions (Plant Feuerbach). Attachments: 1) Single_Source_Justification.pdf: Department head's countersigned sole-source justification citing 8-week axis re-qualification risk. 2) Technical_Specification_v2.xlsx: Detailed rail geometry dimensions and corrosion coating requirements. 3) Market_Benchmark_Report.pdf: Third-party pricing analysis comparing quoted rates against weighted industry averages. 4) Rail_Validation_Results.pdf: Previous axis qualification test data supporting the co-development claim.<br><br><strong>Key Findings:</strong> NDA required — not executed · No framework agreement · Single-source dependency · Quality risk level C",
    aiSummaryPlain: "Request 30890001 is a qualitative procurement under MG 4412 (Mechanical drive components) for 486,400.00 EUR to Lindmark Präzision GmbH — precision linear guideways for pilot line retrofit, Power Solutions (Plant Feuerbach). Attachments: 1) Single_Source_Justification.pdf: Department head's countersigned sole-source justification citing 8-week axis re-qualification risk. 2) Technical_Specification_v2.xlsx: Detailed rail geometry dimensions and corrosion coating requirements. 3) Market_Benchmark_Report.pdf: Third-party pricing analysis comparing quoted rates against weighted industry averages. 4) Rail_Validation_Results.pdf: Previous axis qualification test data supporting the co-development claim.\n\nKey Findings: NDA required — not executed · No framework agreement · Single-source dependency · Quality risk level C",
    summary: "AI analysis identifies 11.4% price deviation above benchmark, single-source dependency on Lindmark with no approved alternate supplier, and an unusual order pattern (3 orders in 6 weeks). Framework agreement FA-2024-118 covers 82% of scope with 1.94 M EUR remaining capacity. The Single_Source_Justification.pdf contains the department head's countersigned sole-source justification citing an eight-week axis re-qualification risk. Technical_Specification_v2.xlsx provides detailed rail geometry dimensions and corrosion coating requirements. Market_Benchmark_Report.pdf includes third-party pricing analysis comparing quoted rates against weighted industry averages. Rail_Validation_Results.pdf documents previous axis qualification test data supporting the co-development claim. Recommended action: Approve with conditions — apply FA pricing and initiate limited tender for second source.",
    attachments: [
      { "id": 1, "name": "Single_Source_Justification.pdf", "type": "PDF", "size": "245 KB", "date": "2026-01-15" },
      { "id": 2, "name": "Technical_Specification_v2.xlsx", "type": "Excel", "size": "1.2 MB", "date": "2026-01-14" },
      { "id": 3, "name": "Market_Benchmark_Report.pdf", "type": "PDF", "size": "890 KB", "date": "2026-01-13" },
      { "id": 4, "name": "Rail_Validation_Results.pdf", "type": "PDF", "size": "1.5 MB", "date": "2026-01-12" }
    ],
    notifications: [
      { "id": 1, "text": "AI analysis complete for 30890001", "time": "10 min ago", "read": false },
      { "id": 2, "text": "Questionnaire sent to Björn Thierbach", "time": "1 hour ago", "read": false },
      { "id": 3, "text": "New sourcing request 30890001 assigned", "time": "3 hours ago", "read": true }
    ],
    supplierAnalytics: {
      recommendation: {
        verdict: "Approve with conditions",
        reasoning: "The current single-source dependency on Lindmark Präzision carries moderate risk due to the co-developed rail geometry. However, the framework agreement FA-2024-118 provides 82% coverage with 1.94M EUR remaining capacity. Recommend approval contingent on initiating a limited competitive tender for a second source within 60 days and applying FA pricing.",
        confidence: 78
      },
      strategyEvaluation: {
        supplierStrategy: {
          assessment: "Consolidation opportunity identified",
          details: "Lindmark is a preferred supplier with low risk and strong performance history. However, three orders in six weeks each just below the tender threshold suggest potential bundling and competitive tender opportunities. The co-developed geometry limits immediate diversification but allows for phased competition.",
          score: 64,
          scoreLabel: "Moderate"
        },
        contractAnalysis: {
          assessment: "Partial contract utilization",
          details: "FA-2024-118 (Lindmark) covers 82% with 1.94M EUR capacity remaining — strong fallback position. FA-2023-402 provides alternative supplier coverage at 640k EUR capacity. Both agreements are active and in good standing.",
          coverageScore: 82
        }
      },
      competitionAssessment: {
        competitionForeseen: true,
        confidence: "High",
        details: "Historical tenders for similar linear motion components averaged four bidders. Market analysis identifies at least two qualified alternative suppliers (THK GmbH, Schaeffler Technologies). The proprietary geometry is the primary barrier — spec optimization (relaxing the non-functional corrosion coating requirement) would open competition significantly.",
        barriers: [
          "Co-developed rail geometry on pilot line",
          "8-week axis re-qualification risk",
          "Current coating spec adds non-functional cost"
        ],
        enablers: [
          "DIN-compliant equivalent rail sets available",
          "Coating spec not functionally required for indoor use",
          "FA agreement capacity sufficient for transition",
          "Bamberg/Homburg demands bundleable"
        ]
      },
      singleSourceViability: {
        viable: false,
        reasoning: "Single source does not make strategic sense long-term. While the co-development justification is technically valid for the immediate pilot line need, the unusual order pattern (3 orders in 6 weeks, each just below tender threshold) raises compliance concerns. The AI analysis flags 11.4% price deviation above benchmark. Recommendation: approve as sole-source for this specific request only, with a committed timeline for second-source qualification.",
        shortTermJustified: true,
        longTermRisk: "High — price deviation (+11.4%), compliance risk (unusual order pattern), single dependency",
        mitigations: [
          "Initiate limited tender for second source within 60 days",
          "Relax corrosion coating spec to DIN standard",
          "Apply FA pricing from FA-2024-118",
          "Bundle Bamberg and Homburg demands for volume pricing"
        ]
      },
      similarDemands: [
        {
          srId: "SR-2026-003210",
          date: "2025-10-15",
          supplier: "Lindmark Präzision GmbH",
          amount: "412,000.00 EUR",
          materialGroup: "MG 4412",
          description: "Linear guideways — Line C expansion",
          outcome: "Approved — limited tender, 2 additional bidders selected",
          savings: "9.2%"
        },
        {
          srId: "SR-2026-002845",
          date: "2025-09-02",
          supplier: "Lindmark Präzision GmbH",
          amount: "378,500.00 EUR",
          materialGroup: "MG 4412",
          description: "Replacement rail sets — Homburg plant",
          outcome: "Approved — sole source justified",
          savings: "0%"
        },
        {
          srId: "SR-2025-007891",
          date: "2025-06-20",
          supplier: "Lindmark Präzision GmbH",
          amount: "520,000.00 EUR",
          materialGroup: "MG 4412",
          description: "Pilot line retrofit — initial phase",
          outcome: "Approved — bundled with Homburg demand",
          savings: "11.5%"
        },
        {
          srId: "SR-2025-006234",
          date: "2025-04-10",
          supplier: "THK GmbH",
          amount: "445,000.00 EUR",
          materialGroup: "MG 4412",
          description: "Linear motion components — Bamberg plant",
          outcome: "Approved — competitive tender, 3 bidders",
          savings: "13.8%"
        }
      ]
    },
    itemCount: 4
  },

  "30890002": {
    request: {
      title: "Hydraulic power units — Line B expansion",
      breadcrumbModule: "Approval inbox",
      breadcrumbItem: "30890002",
      email: "mailto:duraisamy.karthik@in.bosch.com?subject=30890002%20-%20Technical%20Clarification%20Request",
      requestData: [
        { "label": "TOTAL ESTIMATED PRICE", "value": "892,700.00 EUR" },
        { "label": "Business unit", "value": "Power Solutions — Plant Lohr" },
        { "label": "Department", "value": "Assembly Engineering (MFE4)" },
        { "label": "Material group", "value": "MG 4200 — Hydraulic systems" },
        { "label": "Proposed supplier", "value": "Bosch Rexroth AG" },
        { "label": "Technical Contact", "value": "Karthik Duraisamy (BD/PTD-TAF7)" },
        { "label": "Preference of request", "value": "Qualitative aspects (e.g., price negotiation, contracts)" },
        { "label": "Procurement type", "value": "Standard order" },
        { "label": "Order type", "value": "Service" },
        { "label": "Recurring demand", "value": "Yes, this is a recurring demand" },
        { "label": "Quotation deadline", "value": "15.11.2026" },
        { "label": "Long Description", "value": "Software Inc. Customization and Hosting" },
        { "label": "Preferred delivery date", "value": "16.11.2026" },
        { "label": "Existing contract", "value": "No" },
        { "label": "NDA necessity", "value": "Yes" },
        { "label": "Q-relevance", "value": "Yes" },
        { "label": "Quality risk level", "value": "Risk level C" },
        { "label": "Outsourcing", "value": "No" },
        { "label": "Internal note", "value": "" },
        { "label": "Country", "value": "Germany (DE)" },
        { "label": "Company Code", "value": "3081" },
        { "label": "Plant", "value": "Wernau (3730)" },
        { "label": "Purchasing Organization", "value": "GS i-Buy Z100 (Z100)" }
      ],
      justification: "Capacity expansion for Line B requires additional hydraulic power units. Bosch Rexroth is the OEM provider and the sole source for the proprietary coupling interface. Alternative suppliers would require a 12-week interface redesign."
    },
    checks: [
      { "name": "Compliance & risk check", "status": "error", "statusText": "2 findings", "evidence": "Risk assessment not completed; emergency shutdown procedures not updated for new equipment." },
      { "name": "Material group check", "status": "success", "statusText": "Aligned", "evidence": "MG 4200 matches the classification for hydraulic power units." },
      { "name": "Contract check", "status": "warning", "statusText": "Partial coverage", "evidence": "FA-2025-099 covers 45% of scope; 870 k EUR capacity remains." },
      { "name": "Duplicate demand check", "status": "error", "statusText": "Duplicate found", "evidence": "A similar demand was submitted by Plant Saarlouis on 2026-01-08 (ID: SR-2026-004950)." },
      { "name": "Order pattern check", "status": "success", "statusText": "Normal", "evidence": "Regular replacement cycle; last major purchase was 2024-06-15." }
    ],
    aiAnalysis: [
      { "title": "Spend analysis & classification", "content": "Classify to MG 4200. Divisional spend of 12.4 M EUR over 12 months, with 68% concentrated to Bosch Rexroth.", "status": "High concentration", "badgeType": "warning" },
      { "title": "Contract usage analysis", "content": "FA-2025-099 covers hydraulic equipment but has only 45% coverage. Remaining scope needs competitive tender.", "status": "Action required", "badgeType": "error" },
      { "title": "Price benchmarking & market intelligence", "content": "Quoted 148,500 EUR per unit vs market average of 129,200 EUR. Deviation of 15.2% attributed to proprietary interface requirement.", "status": "Deviation +15.2%", "badgeType": "error" },
      { "title": "Supplier analysis & consolidation", "content": "Bosch Rexroth is OEM with high switching cost. Consider dual-sourcing strategy for next generation.", "status": "Monopoly risk", "badgeType": "warning" },
      { "title": "Competitive analysis (i-Source)", "content": "Historical data shows only 2 bidders per tender for hydraulic units. Recommend opening to Parker Hannifin and Eaton.", "status": "Strategy proposed", "badgeType": "warning" },
      { "title": "Specification optimization", "content": "Current spec includes redundant safety circuits already covered by plant-level ESD. Redundancy can be removed for this line.", "status": "Savings opportunity", "badgeType": "success" }
    ],
    scorecard: [
      { "label": "Cost impact", "assessment": "Significantly overpriced", "score": 38, "status": "error", "statusLabel": "Red", "evidence": "Price deviation of 15.2% against market benchmark with limited competition." },
      { "label": "Compliance", "assessment": "Multiple issues", "score": 58, "status": "error", "statusLabel": "Red", "evidence": "Risk assessment incomplete; duplicate demand not reconciled." },
      { "label": "Supplier risk", "assessment": "Medium", "score": 74, "status": "warning", "statusLabel": "Yellow", "evidence": "Bosch Rexroth is OEM but dual-sourcing strategy recommended." },
      { "label": "Savings potential", "assessment": "10–15% · ~110 k EUR", "score": 62, "status": "warning", "statusLabel": "Yellow", "evidence": "Contract application and specification optimization offer savings." },
      { "label": "Consolidation potential", "assessment": "2 demands · 1.1 M EUR", "score": 68, "status": "warning", "statusLabel": "Yellow", "evidence": "Line B expansion and Saarlouis demand can be bundled." }
    ],
    contracts: [
      { "id": "FA-2025-099", "supplier": "Bosch Rexroth AG", "capacity": "870 k EUR", "coverage": "45%" },
      { "id": "FA-2023-201", "supplier": "Hydraulic systems group", "capacity": "420 k EUR", "coverage": "Alternative supplier available" }
    ],
    timeline: [
      { "time": "2026-01-10 14:20", "description": "Sourcing request submitted", "icon": "ui-ic-document" },
      { "time": "2026-01-10 14:22", "description": "AI analysis and scorecard generated", "icon": "ui-ic-sparkle" },
      { "time": "2026-01-10 14:25", "description": "Controller Simon Brandt notified", "icon": "ui-ic-bell" },
      { "time": "2026-01-11 09:45", "description": "Duplicate demand flagged — SR-2026-004950", "icon": "ui-ic-alert-warning" }
    ],
    questions: [
      { "question": "Can the proprietary interface requirement be documented for future open-sourcing by the OEM?" },
      { "question": "Is the emergency shutdown integration a legal requirement or a company standard that can be aligned with plant-level ESD?" },
      { "question": "Can the Line B and Saarlouis demands be merged into a single tender to leverage volume discounts?" },
      { "question": "Has Parker Hannifin been evaluated as an alternative supplier for the hydraulic power units?" }
    ],
    technicalContactEmail: "duraisamy.karthik@in.bosch.com",
    aiSummary: "<strong>Request 30890002:</strong> Qualitative procurement under MG 4200 (Hydraulic systems) for 892,700.00 EUR to Bosch Rexroth AG — hydraulic power units for Line B expansion, Power Solutions (Plant Lohr). Attachments: 1) LineB_Capacity_Analysis.pdf: Production capacity requirements and expansion justification. 2) OEM_Sole_Source_Justification.pdf: OEM coupling interface documentation supporting sole-source claim. 3) Risk_Assessment_Draft.pdf: Preliminary risk assessment pending HSE approval. 4) Saarlouis_Demand_Summary.xlsx: Duplicate demand details that could be merged for volume discounts. 5) Technical_Data_Sheets.pdf: Hydraulic power unit specifications.<br><br><strong>Key Findings:</strong> NDA required — not executed · No framework agreement · New supplier · Quality risk level C · Duplicate demand not reconciled · Incomplete risk assessment",
    aiSummaryPlain: "Request 30890002 is a qualitative procurement under MG 4200 (Hydraulic systems) for 892,700.00 EUR to Bosch Rexroth AG — hydraulic power units for Line B expansion, Power Solutions (Plant Lohr). Attachments: 1) LineB_Capacity_Analysis.pdf: Production capacity requirements and expansion justification. 2) OEM_Sole_Source_Justification.pdf: OEM coupling interface documentation supporting sole-source claim. 3) Risk_Assessment_Draft.pdf: Preliminary risk assessment pending HSE approval. 4) Saarlouis_Demand_Summary.xlsx: Duplicate demand details that could be merged for volume discounts. 5) Technical_Data_Sheets.pdf: Hydraulic power unit specifications.\n\nKey Findings: NDA required — not executed · No framework agreement · New supplier · Quality risk level C · Duplicate demand not reconciled · Incomplete risk assessment",
    summary: "Capacity expansion for Line B requires 2 additional hydraulic power units from Bosch Rexroth (OEM). Proprietary coupling interface creates sole-source situation with 12-week redesign lead time for alternatives. FA-2025-099 provides partial coverage (45%) with 870 k EUR remaining. Duplicate demand detected from Plant Saarlouis that could be consolidated. Price deviation of 15.2% attributed to proprietary interface requirement. The LineB_Capacity_Analysis.pdf documents production capacity requirements and expansion justification. The OEM_Sole_Source_Justification.pdf provides Bosch Rexroth OEM coupling interface documentation supporting sole-source claim. The Risk_Assessment_Draft.pdf contains preliminary risk assessment pending HSE approval. The Saarlouis_Demand_Summary.xlsx outlines duplicate demand details that could be merged for volume discounts. The Technical_Data_Sheets.pdf includes hydraulic power unit specifications. Recommended action: Approve as sole-source with duplicate demand consolidation and initiate dual-sourcing strategy for next generation.",
    attachments: [
      { "id": 1, "name": "LineB_Capacity_Analysis.pdf", "type": "PDF", "size": "2.1 MB", "date": "2026-01-10" },
      { "id": 2, "name": "OEM_Sole_Source_Justification.pdf", "type": "PDF", "size": "340 KB", "date": "2026-01-10" },
      { "id": 3, "name": "Risk_Assessment_Draft.pdf", "type": "PDF", "size": "560 KB", "date": "2026-01-09" },
      { "id": 4, "name": "Saarlouis_Demand_Summary.xlsx", "type": "Excel", "size": "780 KB", "date": "2026-01-08" },
      { "id": 5, "name": "Technical_Data_Sheets.pdf", "type": "PDF", "size": "3.4 MB", "date": "2026-01-07" }
    ],
    notifications: [
      { "id": 1, "text": "AI analysis complete for 30890002", "time": "15 min ago", "read": false },
      { "id": 2, "text": "Duplicate demand detected with SR-2026-004950", "time": "1 hour ago", "read": false },
      { "id": 3, "text": "New sourcing request 30890002 assigned", "time": "5 hours ago", "read": true }
    ],
    supplierAnalytics: {
      recommendation: {
        verdict: "Approve as sole-source with conditions",
        reasoning: "Bosch Rexroth is the OEM with a proprietary coupling interface that creates a genuine sole-source situation requiring a 12-week redesign lead time for alternatives. The duplicate demand from Plant Saarlouis should be consolidated to leverage volume. Recommend approval contingent on completing risk assessment, reconciling duplicate demand, and initiating a dual-sourcing strategy for the next generation.",
        confidence: 72
      },
      strategyEvaluation: {
        supplierStrategy: {
          assessment: "High concentration risk — OEM dependency",
          details: "Bosch Rexroth accounts for 68% of the divisional hydraulic spend (12.4 M EUR over 12 months). As the OEM with proprietary interfaces, switching costs are extremely high. However, a dual-sourcing strategy should be developed for next-generation equipment by documenting the proprietary requirements for future open-sourcing.",
          score: 48,
          scoreLabel: "At Risk"
        },
        contractAnalysis: {
          assessment: "Low contract utilization — action required",
          details: "FA-2025-099 covers only 45% of scope with 870 k EUR remaining capacity. This is insufficient for a planned Line B expansion. FA-2023-201 provides alternative supplier capacity at 420 k EUR. Both agreements need expansion or new competitive tender for remaining scope.",
          coverageScore: 45
        }
      },
      competitionAssessment: {
        competitionForeseen: false,
        confidence: "High",
        details: "Limited competition expected for this specific request due to OEM proprietary interface requirements. Historical data shows only 2 bidders per tender for hydraulic power units with proprietary interfaces. However, opening the specification for non-proprietary components and including Parker Hannifin and Eaton as evaluated alternatives could increase competition for future orders.",
        barriers: [
          "Proprietary coupling interface (OEM-specific)",
          "12-week redesign lead time for alternatives",
          "Emergency shutdown integration complexity"
        ],
        enablers: [
          "Redundant safety circuits can be removed (covered by plant ESD)",
          "Proprietary interface documentation for future open-sourcing",
          "Parker Hannifin and Eaton already evaluated as alternatives",
          "Saarlouis demand can be bundled for volume leverage"
        ]
      },
      singleSourceViability: {
        viable: true,
        reasoning: "Single source is justifiable for this specific request due to OEM proprietary interface requirements. The 12-week redesign lead time for alternatives creates an immediate need that cannot be met through competitive tender. However, this is a short-term justification only — long-term strategic risk from 68% spend concentration and incomplete risk assessment status make sustained sole-source arrangements unacceptable.",
        shortTermJustified: true,
        longTermRisk: "Very High — 68% OEM concentration, incomplete risk assessment, duplicate demand, price deviation (+15.2%)",
        mitigations: [
          "Document proprietary interface requirements for future open-sourcing",
          "Initiate dual-sourcing strategy for next generation equipment",
          "Evaluate Parker Hannifin and Eaton for non-proprietary components",
          "Consolidate Line B and Saarlouis demands for volume discounts",
          "Complete HSE risk assessment before final approval"
        ]
      },
      similarDemands: [
        {
          srId: "SR-2026-004950",
          date: "2026-01-08",
          supplier: "Bosch Rexroth AG",
          amount: "345,000.00 EUR",
          materialGroup: "MG 4200",
          description: "Hydraulic power units — Saarlouis plant",
          outcome: "Duplicate — to be consolidated with this request",
          savings: "TBD"
        },
        {
          srId: "SR-2025-008120",
          date: "2025-07-22",
          supplier: "Bosch Rexroth AG",
          amount: "765,000.00 EUR",
          materialGroup: "MG 4200",
          description: "Hydraulic power units — Line A maintenance",
          outcome: "Approved — OEM sole source",
          savings: "0%"
        },
        {
          srId: "SR-2025-005430",
          date: "2025-03-15",
          supplier: "Parker Hannifin",
          amount: "520,000.00 EUR",
          materialGroup: "MG 4200",
          description: "Hydraulic power units — Plant Lohr general maintenance",
          outcome: "Approved — competitive tender, Parker selected",
          savings: "8.7%"
        },
        {
          srId: "SR-2025-004100",
          date: "2025-01-20",
          supplier: "Bosch Rexroth AG",
          amount: "680,000.00 EUR",
          materialGroup: "MG 4200",
          description: "Hydraulic power units — production capacity upgrade",
          outcome: "Approved — bundled with Lohr general maintenance",
          savings: "6.3%"
        }
      ]
    },
    itemCount: 5
  },

  "30890003": {
    request: {
      title: "Industrial sensors & encoders — Smart Factory pilot",
      breadcrumbModule: "Approval inbox",
      breadcrumbItem: "30890003",
      email: "mailto:duraisamy.karthik@in.bosch.com?subject=30890003%20-%20Technical%20Clarification%20Request",
      requestData: [
        { "label": "TOTAL ESTIMATED PRICE", "value": "312,500.00 EUR" },
        { "label": "Business unit", "value": "Connected Mobility — Plant Amberg" },
        { "label": "Department", "value": "Automation Systems (AEK2)" },
        { "label": "Material group", "value": "MG 4420 — Electronic components" },
        { "label": "Proposed supplier", "value": "SICK AG" },
        { "label": "Technical Contact", "value": "Karthik Duraisamy (BD/PTD-TAF7)" },
        { "label": "Preference of request", "value": "Qualitative aspects (e.g., price negotiation, contracts)" },
        { "label": "Procurement type", "value": "Standard order" },
        { "label": "Order type", "value": "Service" },
        { "label": "Recurring demand", "value": "Yes, this is a recurring demand" },
        { "label": "Quotation deadline", "value": "15.11.2026" },
        { "label": "Long Description", "value": "Software Inc. Customization and Hosting" },
        { "label": "Preferred delivery date", "value": "16.11.2026" },
        { "label": "Existing contract", "value": "No" },
        { "label": "NDA necessity", "value": "Yes" },
        { "label": "Q-relevance", "value": "Yes" },
        { "label": "Quality risk level", "value": "Risk level C" },
        { "label": "Outsourcing", "value": "No" },
        { "label": "Internal note", "value": "" },
        { "label": "Country", "value": "Germany (DE)" },
        { "label": "Company Code", "value": "3081" },
        { "label": "Plant", "value": "Wernau (3730)" },
        { "label": "Purchasing Organization", "value": "GS i-Buy Z100 (Z100)" }
      ],
      justification: "Smart Factory pilot line requires high-precision position sensors and absolute encoders. SICK AG has delivered similar equipment for the Amberg digitalization initiative (2024) with proven interoperability with Bosch PLC infrastructure."
    },
    checks: [
      { "name": "Compliance & risk check", "status": "success", "statusText": "Clean", "evidence": "Risk assessment completed and approved by HSE department. All safety documentation included." },
      { "name": "Material group check", "status": "success", "statusText": "Aligned", "evidence": "MG 4420 matches classification for industrial sensors and encoders." },
      { "name": "Contract check", "status": "success", "statusText": "Full coverage", "evidence": "FA-2024-150 provides 100% coverage; 1.3 M EUR capacity remains." },
      { "name": "Duplicate demand check", "status": "success", "statusText": "No duplicates", "evidence": "No overlapping request found across divisions in the last 90 days." },
      { "name": "Order pattern check", "status": "success", "statusText": "Normal", "evidence": "Annual maintenance cycle; consistent ordering pattern observed over 3 years." }
    ],
    aiAnalysis: [
      { "title": "Spend analysis & classification", "content": "Classify to MG 4420. Divisional spend of 8.7 M EUR over 12 months, with 42% to SICK AG. Diversification recommended.", "status": "Moderate concentration", "badgeType": "warning" },
      { "title": "Contract usage analysis", "content": "FA-2024-150 provides full coverage at contracted pricing. No competitive tender required per FA terms.", "status": "No action needed", "badgeType": "success" },
      { "title": "Price benchmarking & market intelligence", "content": "Quoted 4,870 EUR per encoder vs market average of 4,650 EUR. Deviation of 4.8% within acceptable range.", "status": "Deviation +4.8%", "badgeType": "success" },
      { "title": "Supplier analysis & consolidation", "content": "SICK AG proven supplier from 2024 initiative. Consider introducing Pepperl+Fuchs as second source for future resilience.", "status": "Expansion opportunity", "badgeType": "success" },
      { "title": "Competitive analysis (i-Source)", "content": "Current spec is proprietary to SICK AG interface. Evaluate generic EtherCAT-compatible alternatives for next purchase.", "status": "Spec review recommended", "badgeType": "warning" },
      { "title": "Specification optimization", "content": "Requested IP67 rating exceeds actual line conditions (IP54 sufficient). Upgrading to IP69K adds 8% unnecessary cost.", "status": "Savings opportunity", "badgeType": "success" }
    ],
    scorecard: [
      { "label": "Cost impact", "assessment": "Within range", "score": 82, "status": "success", "statusLabel": "Green", "evidence": "Price deviation of 4.8% against market benchmark, within acceptable tolerance." },
      { "label": "Compliance", "assessment": "Fully compliant", "score": 91, "status": "success", "statusLabel": "Green", "evidence": "All compliance checks passed. Risk assessment approved." },
      { "label": "Supplier risk", "assessment": "Low", "score": 88, "status": "success", "statusLabel": "Green", "evidence": "SICK AG is a proven supplier with strong track record at Amberg plant." },
      { "label": "Savings potential", "assessment": "3–5% · ~12 k EUR", "score": 95, "status": "success", "statusLabel": "Green", "evidence": "IP69K spec upgrade can be relaxed to IP67 for cost savings." },
      { "label": "Consolidation potential", "assessment": "Full contract coverage", "score": 93, "status": "success", "statusLabel": "Green", "evidence": "FA-2024-150 provides 100% coverage; no bundling needed." }
    ],
    contracts: [
      { "id": "FA-2024-150", "supplier": "SICK AG", "capacity": "1.3 M EUR", "coverage": "100%" },
      { "id": "FA-2023-287", "supplier": "Sensors and electronics", "capacity": "380 k EUR", "coverage": "Backup supplier" }
    ],
    timeline: [
      { "time": "2026-10-01 08:15", "description": "Sourcing request submitted", "icon": "ui-ic-document" },
      { "time": "2026-10-01 08:17", "description": "AI analysis and scorecard generated", "icon": "ui-ic-sparkle" },
      { "time": "2026-10-01 08:18", "description": "Controller Simon Brandt notified", "icon": "ui-ic-bell" },
      { "time": "2026-10-02 11:30", "description": "Risk assessment verified by HSE", "icon": "ui-ic-checkmark" },
      { "time": "2026-10-03 09:00", "description": "Contract coverage confirmed — FA-2024-150", "icon": "ui-ic-document-check" }
    ],
    questions: [
      { "question": "Can the IP67 rating be relaxed to IP54 for the non-washdown areas to reduce cost by an estimated 8%?" },
      { "question": "Has Pepperl+Fuchs been included in the specification as an alternative supplier for future resilience?" },
      { "question": "Are the requested encoders compatible with the existing Siemens PLC infrastructure without additional gateways?" }
    ],
    technicalContactEmail: "duraisamy.karthik@in.bosch.com",
    aiSummary: "<strong>Request 30890003:</strong> Qualitative procurement under MG 4420 (Electronic components) for 312,500.00 EUR to SICK AG — high-precision position sensors and absolute encoders for Smart Factory pilot, Connected Mobility (Plant Amberg). Attachments: 1) Amberg_Implementation_Report.pdf: SICK AG equipment performance data from 2024 Amberg digitalization initiative. 2) PLC_Interoperability_Certification.pdf: Bosch PLC infrastructure compatibility certification. 3) Sensor_Specification_Sheet.pdf: Detailed technical specifications for position sensors and encoders.<br><br><strong>Key Findings:</strong> NDA required — not executed · No framework agreement · New supplier · Quality risk level C",
    aiSummaryPlain: "Request 30890003 is a qualitative procurement under MG 4420 (Electronic components) for 312,500.00 EUR to SICK AG — high-precision position sensors and absolute encoders for Smart Factory pilot, Connected Mobility (Plant Amberg). Attachments: 1) Amberg_Implementation_Report.pdf: SICK AG equipment performance data from 2024 Amberg digitalization initiative. 2) PLC_Interoperability_Certification.pdf: Bosch PLC infrastructure compatibility certification. 3) Sensor_Specification_Sheet.pdf: Detailed technical specifications for position sensors and encoders.\n\nKey Findings: NDA required — not executed · No framework agreement · New supplier · Quality risk level C",
    summary: "Smart Factory pilot line requires high-precision position sensors and absolute encoders from SICK AG, a proven supplier from the 2024 Amberg digitalization initiative. FA-2024-150 provides full coverage (100%) at contracted pricing with 1.3 M EUR remaining capacity. All compliance checks passed including HSE risk assessment approval. Price deviation of 4.8% is within acceptable range. IP69K spec upgrade adds 8% unnecessary cost — can be relaxed to IP67. The Amberg_Implementation_Report.pdf contains SICK AG equipment performance data from the Amberg digitalization initiative (2024). The PLC_Interoperability_Certification.pdf documents Bosch PLC infrastructure compatibility certification. The Sensor_Specification_Sheet.pdf provides detailed technical specifications for position sensors and encoders. Recommended action: Approve — full contract coverage, compliant, and savings opportunity via specification optimization.",
    attachments: [
      { "id": 1, "name": "Amberg_Implementation_Report.pdf", "type": "PDF", "size": "2.8 MB", "date": "2026-10-01" },
      { "id": 2, "name": "PLC_Interoperability_Certification.pdf", "type": "PDF", "size": "670 KB", "date": "2026-09-30" },
      { "id": 3, "name": "Sensor_Specification_Sheet.pdf", "type": "PDF", "size": "1.1 MB", "date": "2026-09-28" }
    ],
    notifications: [
      { "id": 1, "text": "AI analysis complete for 30890003", "time": "2 hours ago", "read": false },
      { "id": 2, "text": "Scorecard generated — all dimensions green", "time": "4 hours ago", "read": true }
    ],
    supplierAnalytics: {
      recommendation: {
        verdict: "Approve",
        reasoning: "All dimensions are green. SICK AG is a proven supplier with full contract coverage at contracted pricing (FA-2024-150 provides 100% coverage, 1.3M EUR remaining). All compliance checks passed including HSE risk assessment. Price deviation of 4.8% is within acceptable tolerance. Clear savings opportunity via IP69K to IP67 spec relaxation (3-5% / ~12k EUR). No bundling needed.",
        confidence: 92
      },
      strategyEvaluation: {
        supplierStrategy: {
          assessment: "Proven relationship — diversification opportunity",
          details: "SICK AG is a proven supplier from the 2024 Amberg digitalization initiative with documented interoperability with Bosch PLC infrastructure. 42% divisional concentration warrants introducing Pepperl+Fuchs as a second source for future resilience. The current relationship is healthy and should be maintained while building alternative capability.",
          score: 78,
          scoreLabel: "Good"
        },
        contractAnalysis: {
          assessment: "Full contract coverage",
          details: "FA-2024-150 (SICK AG) provides 100% coverage at contracted pricing with 1.3M EUR capacity remaining — excellent position. FA-2023-287 provides backup supplier capacity at 380k EUR. No competitive tender required per FA terms.",
          coverageScore: 100
        }
      },
      competitionAssessment: {
        competitionForeseen: false,
        confidence: "Medium",
        details: "Competition is not currently foreseen due to SICK AG's proprietary interface and proven interoperability with existing Siemens PLC infrastructure. However, the current spec is partially proprietary to SICK AG — evaluating generic EtherCAT-compatible alternatives for the next purchase could significantly increase competition. The IP69K spec upgrade is an unnecessary cost driver that should be relaxed.",
        barriers: [
          "SICK AG proprietary interface",
          "Siemens PLC infrastructure compatibility (proven with SICK AG only)",
          "Smart Factory pilot timeline constraints"
        ],
        enablers: [
          "IP69K spec relaxation to IP67 saves 8% unnecessarily",
          "EtherCAT-compatible alternatives available",
          "Pepperl+Fuchs already evaluated as second source candidate",
          "Full FA coverage provides negotiation leverage"
        ]
      },
      singleSourceViability: {
        viable: true,
        reasoning: "Single source is justified for this specific request due to proven interoperability with Siemens PLC infrastructure and the Smart Factory pilot timeline. SICK AG has a documented track record from the 2024 Amberg initiative. However, long-term strategic risk is moderate due to 42% divisional spend concentration. The recommendation is to approve now while developing a second-source qualification program.",
        shortTermJustified: true,
        longTermRisk: "Moderate — 42% concentration, proprietary interface, no competitive tender history",
        mitigations: [
          "Introduce Pepperl+Fuchs as second source for next purchase",
          "Evaluate generic EtherCAT-compatible alternatives",
          "Relax IP69K to IP67 specification for cost savings",
          "Document interface requirements for future open-sourcing",
          "Monitor spend concentration against 50% threshold"
        ]
      },
      similarDemands: [
        {
          srId: "SR-2026-001890",
          date: "2025-11-10",
          supplier: "SICK AG",
          amount: "285,000.00 EUR",
          materialGroup: "MG 4420",
          description: "Position sensors — Amberg digitalization phase 2",
          outcome: "Approved — FA pricing applied",
          savings: "Contracted"
        },
        {
          srId: "SR-2025-009100",
          date: "2025-08-25",
          supplier: "Pepperl+Fuchs",
          amount: "298,000.00 EUR",
          materialGroup: "MG 4420",
          description: "Industrial sensors — Plant Lohr expansion",
          outcome: "Approved — competitive tender, 2 bidders",
          savings: "7.1%"
        },
        {
          srId: "SR-2025-007650",
          date: "2025-06-05",
          supplier: "SICK AG",
          amount: "410,000.00 EUR",
          materialGroup: "MG 4420",
          description: "Encoders and position sensors — Amberg initiative",
          outcome: "Approved — sole source, FA-2024-150",
          savings: "Contracted"
        },
        {
          srId: "SR-2025-003800",
          date: "2025-02-18",
          supplier: "SICK AG",
          amount: "355,000.00 EUR",
          materialGroup: "MG 4420",
          description: "Smart Factory pilot — initial sensor deployment",
          outcome: "Approved — sole source, pilot line critical path",
          savings: "Contracted"
        }
      ]
    },
    itemCount: 3
  },

  "30890343": {
    request: {
      title: "Software Inc. Customization and Hosting",
      breadcrumbModule: "Approval inbox",
      breadcrumbItem: "30890343",
      email: "mailto:max.mustermann@in.bosch.com?subject=30890343%20-%20Technical%20Clarification%20Request",
      requestData: [
        { "label": "TOTAL ESTIMATED PRICE", "value": "150,000.00 EUR" },
        { "label": "Business unit", "value": "HC - Home Comfort" },
        { "label": "Department", "value": "HC/ABC" },
        { "label": "Material group", "value": "NA470 - Cloud Software (inkl. SaaS)" },
        { "label": "Proposed supplier", "value": "CAS Software AG (84998)" },
        { "label": "Technical Contact", "value": "Erika Musterfrau (HC/ABC)" },
        { "label": "Preference of request", "value": "Qualitative aspects (e.g., price negotiation, contracts)" },
        { "label": "Procurement type", "value": "Standard order" },
        { "label": "Order type", "value": "Service" },
        { "label": "Recurring demand", "value": "Yes, this is a recurring demand" },
        { "label": "Quotation deadline", "value": "15.11.2026" },
        { "label": "Long Description", "value": "Software Inc. Customization and Hosting" },
        { "label": "Preferred delivery date", "value": "16.11.2026" },
        { "label": "Existing contract", "value": "No" },
        { "label": "NDA necessity", "value": "Yes" },
        { "label": "Q-relevance", "value": "Yes" },
        { "label": "Quality risk level", "value": "Risk level C" },
        { "label": "Outsourcing", "value": "No" },
        { "label": "Internal note", "value": "" },
        { "label": "Country", "value": "Germany (DE)" },
        { "label": "Company Code", "value": "3081" },
        { "label": "Plant", "value": "Wernau (3730)" },
        { "label": "Purchasing Organization", "value": "GS i-Buy Z100 (Z100)" }
      ],
      justification: "Service order for customization and hosting of Split-Klima-Konfigurator. Qualitative procurement — price negotiation and contract setup required. Recurring demand for cloud SaaS hosting."
    },
    checks: [
      { "name": "Compliance & risk check", "status": "warning", "statusText": "2 findings", "evidence": "NDA not yet executed. Quality risk level C requires additional review before approval." },
      { "name": "Material group check", "status": "success", "statusText": "Aligned", "evidence": "NA470 matches the strategic classification for cloud software and SaaS services." },
      { "name": "Contract check", "status": "error", "statusText": "No existing contract", "evidence": "No framework agreement or existing contract found for CAS Software AG. New contract required." },
      { "name": "Duplicate demand check", "status": "success", "statusText": "No duplicates", "evidence": "No overlapping demand found for this scope across divisions in the last 90 days." }
    ],
    aiAnalysis: [
      { "title": "Spend analysis & classification", "content": "Classify the item to NA470. Show divisional cloud software spend of 2.1 M EUR over the last 12 months...", "status": "High confidence", "badgeType": "success" },
      { "title": "Contract usage analysis", "content": "Show that no framework agreement exists for CAS Software AG. Recommend drafting a new SaaS hosting agreement...", "status": "Action required", "badgeType": "error" },
      { "title": "Price benchmarking & market intelligence", "content": "Compare the quoted EUR 150,000 against market benchmarks for comparable SaaS customization services...", "status": "Benchmark pending", "badgeType": "warning" },
      { "title": "Supplier analysis & consolidation", "content": "Describe CAS Software AG as a new supplier in cloud software. Evaluate alternative SaaS providers...", "status": "New supplier", "badgeType": "warning" }
    ],
    scorecard: [
      { "label": "Cost impact", "assessment": "Needs validation", "score": 52, "status": "warning", "statusLabel": "Yellow", "evidence": "EUR 150,000 total cost — market benchmarking pending for cloud hosting services." },
      { "label": "Compliance", "assessment": "Attention required", "score": 48, "status": "warning", "statusLabel": "Yellow", "evidence": "NDA not executed, quality risk level C, no existing contract coverage." },
      { "label": "Supplier risk", "assessment": "Moderate", "score": 55, "status": "warning", "statusLabel": "Yellow", "evidence": "CAS Software AG is a new supplier — no performance history available." },
      { "label": "Savings potential", "assessment": "Low visibility", "score": 35, "status": "error", "statusLabel": "Red", "evidence": "New supplier, no prior pricing history. Savings potential not yet quantified." },
      { "label": "Bundling potential", "assessment": "Limited", "score": 40, "status": "warning", "statusLabel": "Yellow", "evidence": "Single-service request for customization and hosting. Limited bundling opportunity." }
    ],
    contracts: [],
    timeline: [
      { "time": "2026-10-14 08:00", "description": "Sourcing request 30890343 submitted", "icon": "ui-ic-document" },
      { "time": "2026-10-14 08:01", "description": "AI analysis and scorecard generated", "icon": "ui-ic-sparkle" },
      { "time": "2026-10-14 08:02", "description": "Controller Max Mustermann (HC/DEF) notified", "icon": "ui-ic-bell" }
    ],
    questions: [
      { "question": "Has the NDA with CAS Software AG been executed and stored in the contract management system?" },
      { "question": "Is the requested quality risk level C (Risk level C) acceptable for this hosting scope, or can it be downgraded to level B through additional security controls?" },
      { "question": "Are there existing cloud hosting agreements at Bosch that could be leveraged instead of engaging CAS Software AG as a new supplier?" }
    ],
    technicalContactEmail: "erika.musterfrau@de.bosch.com",
    aiSummary: "<strong>Request 30890343:</strong> Qualitative procurement under NA470 (Cloud Software/SaaS) for 150,000 EUR to CAS Software AG for customization and hosting of the Split-Klima-Konfigurator — a web-based split AC configurator on the CAS Merlin CPQ platform. Attachments: 1) Lastenheft (v0.7, German): Functional scope across 5 indoor unit types, KPI labels, Bosch/Buderus export capabilities. 2) CAS Offer (05.10.2026): 22,235 EUR/month licenses (5 M.Model + 250 M.Sales + 1 API) + 1,990 EUR/month hosting (24,225 EUR/month total), 2-year contract, valid until 31.12.2028. 3) Requirements Spec (v0.7, 23 chapters): Two sizing methods, combination matrix validation, Bosch Single Key ID SSO, EU data processing. 4) Risk Classification (GS/PEQ V2.0): Risk levels A/B/C based on complaint potential and failure costs over €100,000.<br><br><strong>Key Findings:</strong> NDA not executed · No framework agreement · New supplier · Quality risk level C requires compliance clearance before approval.",
    aiSummaryPlain: "Request 30890343 is a qualitative procurement under NA470 (Cloud Software/SaaS) for 150,000 EUR to CAS Software AG for customization and hosting of the Split-Klima-Konfigurator — a web-based split AC configurator on the CAS Merlin CPQ platform. Attachments: 1) Lastenheft (v0.7, German): Functional scope across 5 indoor unit types, KPI labels, Bosch/Buderus export capabilities. 2) CAS Offer (05.10.2026): 22,235 EUR/month licenses (5 M.Model + 250 M.Sales + 1 API) + 1,990 EUR/month hosting (24,225 EUR/month total), 2-year contract, valid until 31.12.2028. 3) Requirements Spec (v0.7, 23 chapters): Two sizing methods, combination matrix validation, Bosch Single Key ID SSO, EU data processing. 4) Risk Classification (GS/PEQ V2.0): Risk levels A/B/C based on complaint potential and failure costs over €100,000.\n\nKey Findings: NDA not executed · No framework agreement · New supplier · Quality risk level C requires compliance clearance before approval.",
    summary: "Sourcing request 30890343 requires customization and hosting services for the Split-Klima-Konfigurator from CAS Software AG. This is a recurring service order under material group NA470 (Cloud Software/SaaS) with a total estimated cost of EUR 150,000.00. The quality risk level C and missing NDA require compliance clearance. No existing contract framework is in place for this supplier.",
    attachments: [
      { "name": "Lastenheft_Split-Klima-Konfigurator_v0_7_ueberarbeitet.docx", "type": "DOCX", "size": "3.2 MB", "date": "2026-10-10" },
      { "name": "ENTWURF_Angebot Bosch Split-Klima-Konfigurator CAS Merlin CPQ.pdf", "type": "PDF", "size": "1.8 MB", "date": "2026-10-08" },
      { "name": "Requirements_Specification_Split-AC-Configurator_v0_7_EN.docx", "type": "DOCX", "size": "2.1 MB", "date": "2026-10-09" },
      { "name": "Risk Classification Climate Configurator.xlsx", "type": "XLSX", "size": "456 KB", "date": "2026-10-11" }
    ],
    notifications: [
      { "id": 1, "text": "AI analysis complete for 30890343", "time": "1 hour ago", "read": false },
      { "id": 2, "text": "NDA not executed — compliance flag raised", "time": "1 hour ago", "read": false }
    ],
    supplierAnalytics: {
      recommendation: {
        verdict: "Ask for more information",
        reasoning: "CAS Software AG is a new supplier with no existing framework agreement. The NDA has not been executed and quality risk level C requires additional compliance review before full approval. Cloud software spend classification aligns to NA470, and the EUR 150,000 total cost is within reasonable range for SaaS customization services. Recommend requesting additional information on security compliance status, proposed SLA terms, and competitive alternatives before proceeding.",
        confidence: 68
      },
      strategyEvaluation: {
        supplierStrategy: {
          assessment: "New supplier — strategic qualification required",
          details: "CAS Software AG is not yet a qualified supplier for cloud SaaS hosting at Bosch. A supplier qualification program should be initiated covering performance metrics, SLA definitions, and security/compliance validation. The recurring demand nature supports building a long-term supplier relationship once initial qualifications are met.",
          score: 55,
          scoreLabel: "Moderate"
        },
        contractAnalysis: {
          assessment: "No existing coverage",
          details: "No framework agreement exists for CAS Software AG. A new SaaS hosting and customization agreement is required. Recommend including SLA-based pricing, data security clauses, and termination provisions aligned to Bosch procurement policy.",
          coverageScore: 0
        }
      },
      competitionAssessment: {
        competitionForeseen: true,
        confidence: "Medium",
        details: "Several qualified SaaS hosting providers are available in the German cloud market (e.g., SAP, AWS, Azure partners). The current specification is partially proprietary to the Split-Klima-Konfigurator — relaxing generic hosting requirements would open competition significantly.",
        barriers: [
          "Proprietary configuration integration with CAS Merlin CPQ",
          "NDA and data security requirements for climate product data",
          "Quality risk level C compliance documentation"
        ],
        enablers: [
          "Standard SaaS hosting requirements (infrastructure, monitoring, SLAs)",
          "Cloud market has multiple qualified German providers",
          "Generic customization services can be competitively sourced"
        ]
      }
    },
    itemCount: 2
  }
};
