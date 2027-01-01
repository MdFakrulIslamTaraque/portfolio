// Projects, career path, skills and certificates. The home page and the CV page both read from here.

// `result` is the one big line on the card. `points` are the details, shown on request and on the CV page.
export const projects = [
  {
    id: 'marketing',
    sketch: 'ads',
    title: 'Marketing analytics platform',
    client: 'Stockholm-based recruitment platform, on Google Cloud',
    result: 'About 80% off the monthly bill',
    line: 'Took it over alone, and made it both fresher and cheaper.',
    points: [
      'Moved dashboards from a daily update to every 15 minutes: 96 runs a day, 95 of every 100 within about 2.5 minutes.',
      'Cut the data BigQuery scans by 83%, by tracing cost job by job, then partitioning and clustering the tables.',
      'Cut orchestration cost by about 90% (December 2026) by replacing an always-on Airflow cluster with dbt-core on Cloud Run.',
      'Built 49 dbt models in three star schemas, with 28 history snapshots and 540 tests.',
      'Rebuilt a 17M-row table with zero rows lost, checked date by date against the old copy.',
      'Built alerting that logs every pipeline event and escalates to Slack.',
    ],
    tools: ['BigQuery', 'dbt', 'Python', 'Airflow', 'Docker', 'SQL'],
  },
  {
    id: 'telecom',
    sketch: 'servers',
    title: 'Telecom messaging analytics',
    client: 'On-prem ClickHouse platform, in progress',
    result: '30.5M real records loaded so far',
    line: 'For a client where cloud is not an option.',
    points: [
      'Building a platform designed for about 10.5M records a day.',
      'Built a 3-node cluster that keeps three copies of the data. If one server fails, its address moves to another in 1 to 4.5 seconds.',
      'Set to replace search-based dashboards (ELK) and a nightly PostgreSQL job.',
    ],
    tools: ['ClickHouse', 'PostgreSQL', 'Docker', 'SQL'],
  },
  {
    id: 'hr',
    sketch: 'people',
    title: 'KPI analytics for an HR product',
    client: 'Software used by many companies, in progress',
    result: '8 metrics live, 47 mapped',
    line: 'Five teams, one agreed meaning for every number.',
    points: [
      'Gathered unwritten metric rules from five teams into one data dictionary.',
      'Assessed a 53-metric request across three source systems and found 47 the data could answer.',
      'Deployed the first 8 metrics: a 16-chart dashboard, refreshed nightly after 8 data checks.',
    ],
    tools: ['PostgreSQL', 'Superset', 'SQL', 'Python'],
  },
  {
    id: 'reporting',
    sketch: 'report',
    title: 'Reporting for smaller teams',
    client: 'Marketing and IoT clients',
    result: '3 person-days saved a month',
    line: 'Reports that used to be built by hand.',
    points: [
      'Automated a monthly SEO report, from Google Analytics to a Superset dashboard.',
      'Built a BigQuery view layer behind Looker Studio for an IoT client, so every report uses the same definitions.',
    ],
    tools: ['BigQuery', 'Looker Studio', 'PostgreSQL', 'dbt', 'Superset', 'SQL'],
  },
];

// Oldest first.
export const journey = [
  { sketch: 'cap', when: '2018 to 2023', title: 'Studied computer science', text: 'Computer Science and Engineering, RUET, Rajshahi' },
  { sketch: 'code', when: 'Nov 2022', title: 'Started as an intern', text: 'Software engineering at Vivasoft' },
  { sketch: 'server', when: 'Sep 2023', title: 'Became a software engineer', text: 'Go APIs, MySQL and Redis for an Australian social health platform' },
  { sketch: 'db', when: 'Apr 2024 to now', title: 'Moved to data engineering', text: 'Warehouses, pipelines and the infrastructure underneath' },
];

// The four numbers under the story.
export const proof = [
  { sketch: 'receipt', big: 'About 80% lower', text: 'monthly cloud bill, October to December 2026' },
  { sketch: 'scan', big: '83% less', text: 'data scanned by BigQuery each day' },
  { sketch: 'checks', big: '540 tests', text: 'on the data, four times a day' },
  { sketch: 'clock', big: 'About 2.5 min', text: 'or less for 95 of every 100 runs' },
];

export const skills = [
  ['Warehouses and modeling', 'BigQuery, ClickHouse, star schemas, history tables (SCD Type 2), partitioning, clustering'],
  ['Pipelines', 'dbt-core, Airflow, Cloud Run, Cloud Functions, Python, Pandas, DuckDB'],
  ['Databases', 'PostgreSQL, MySQL, Microsoft SQL Server'],
  ['Dashboards', 'Looker Studio, Apache Superset'],
  ['Infrastructure', 'Google Cloud, Docker, HAProxy, keepalived, Linux, Git'],
  ['AI-assisted engineering', 'Coding agents limited by permission rules and command checks, with every change reviewed<span class="screen-only">. <a href="notes.html#ai-workflow">See how I use them</a></span>'],
];

export const certificates = [
  { name: 'Databricks Fundamentals', url: 'https://credentials.databricks.com/8e17c069-129d-4bb4-bf62-e51a455d0367' },
  { name: 'HackerRank SQL (Intermediate)', url: 'https://www.hackerrank.com/certificates/b874a6a7d695' },
];
