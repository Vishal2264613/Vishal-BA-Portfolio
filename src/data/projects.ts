export type SectionId = 'hero' | 'excel' | 'sql' | 'powerbi' | 'tableau';

export interface SqlQueryArtifact {
  title: string;
  sql: string;
  outputImage: string;
  caption: string;
}

export interface ProjectItem {
  id: Exclude<SectionId, 'hero'>;
  indexLabel: string;
  navLabel: string;
  backdropWord: string;
  sectionTitle: string;
  subtitle: string;
  projectTitle: string;
  summary: string;
  screenshot: string;
  screenshotAlt: string;
  accentColor: string;
  accentHex: string;
  secondaryHex: string;
  /** Structured analytical breakdown fields */
  details: {
    label: string;
    value: string;
  }[];
  kpis: {
    label: string;
    value: string;
  }[];
  tools: string[];
  githubUrl?: string;
  downloadFile?: {
    label: string;
    href: string;
  };
  sqlArtifacts?: {
    erDiagram: string;
    schemaSql: string;
    queries: SqlQueryArtifact[];
  };
}

export interface HeroCharacterConfig {
  /**
   * Drop your reference image at public/images/character-reference.png
   * and set useReferenceImage: true to display a 2.5D parallax portrait,
   * OR drop a GLB model at public/models/character.glb and set modelPath.
   * When neither override is enabled, the interactive procedural 3D Business Analyst character is rendered.
   */
  mode: 'procedural-3d' | 'reference-image' | 'glb-model';
  referenceImagePath: string;
  glbModelPath: string;
}

export const HERO_CHARACTER_CONFIG: HeroCharacterConfig = {
  mode: 'procedural-3d',
  referenceImagePath: '/images/character-reference.png',
  glbModelPath: '/models/character.glb',
};

export const HERO_COPY = {
  leftEyebrow: "HELLO, I'M",
  firstName: 'VISHAL',
  lastName: 'PAWAR',
  leftSupport:
    'Turning data into insights, improving business processes and supporting smarter decisions.',
  rightEyebrow: 'MY PROFESSIONAL FOCUS',
  roleLineOne: 'BUSINESS',
  roleLineTwo: 'ANALYST',
  rightSupport: 'Business Analysis | MIS Reporting | Data Analytics',
  scrollCue: 'SCROLL TO EXPLORE',
  targetRoles: [
    'Business Analyst',
    'MIS Executive',
    'Reporting Analyst'
  ],
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'excel',
    indexLabel: '01 / DATA ANALYTICS',
    navLabel: 'Excel',
    backdropWord: 'EXCEL',
    sectionTitle: 'EXCEL ANALYTICS',
    subtitle: 'Transforming raw data into meaningful business insights.',
    projectTitle: 'E-Commerce Orders & Channel Performance Dashboard',
    summary:
      'Interactive Microsoft Excel executive workbook tracking 2,400 orders, channel conversion across App, Instagram, Partner App, Target.com, and Website, customer ratings, delivery turnaround, and regional concentration across California.',
    screenshot: '/images/excel-dashboard.png',
    screenshotAlt:
      'Vishal Pawar Microsoft Excel E-Commerce Sales and Delivery Dashboard',
    accentColor: 'emerald',
    accentHex: '#10b981',
    secondaryHex: '#14b8a6',
    details: [
      {
        label: 'Business Problem',
        value:
          'Consolidate multi-channel order volume, revenue, delivery speed, and customer satisfaction across demographics and product categories. [Placeholder: Add company/business context]',
      },
      {
        label: 'Tools & Techniques',
        value:
          'Microsoft Excel, PivotTables, Conditional Formatting Heatmaps, Interactive Slicers (Order Mode & Gender), Dual-Axis Trend Charts, Filled Geo Map.',
      },
      {
        label: 'Analysis Performed',
        value:
          'Evaluated 2,400 orders ($649,019.8 total amount) segmented by Order Mode and Gender, ranked top apparel categories (T-Shirts, Jeans, Sneakers), and mapped California county volume.',
      },
      {
        label: 'Key Findings',
        value:
          'Average delivery time is 2.3 days with a 4.0 rating across 2,400 orders; App orders by Male shoppers represent the largest matrix cell ($123,066), while T-Shirts and Jeans lead category volume.',
      },
    ],
    kpis: [
      { label: 'Total Orders', value: '2,400' },
      { label: 'Total Quantity', value: '$11,997.k' },
      { label: 'Total Amount', value: '649,019.8' },
      { label: 'Avg Rating / Delivery', value: '4.0 ★ / 2.3d' },
    ],
    tools: [
      'Microsoft Excel',
      'PivotTables',
      'Slicers',
      'Heatmaps',
      'Geo Mapping',
    ],
    githubUrl: undefined,
  },
  {
    id: 'sql',
    indexLabel: '02 / DATABASE ANALYSIS',
    navLabel: 'SQL',
    backdropWord: 'SQL',
    sectionTitle: 'SQL ANALYSIS',
    subtitle: 'Extracting meaningful insights from structured data.',
    projectTitle: 'Performance Evaluation System (MySQL)',
    summary:
      'Relational database designed and implemented in SQL to maintain employee performance records, compute departmental benchmarks, rank top performers with window functions, and log review inserts via triggers.',
    screenshot: '/images/sql-project.png',
    screenshotAlt:
      'Vishal Pawar SQL Performance Evaluation System ER Diagram and Query Outputs',
    accentColor: 'cyan',
    accentHex: '#06b6d4',
    secondaryHex: '#3b82f6',
    details: [
      {
        label: 'Project Objective',
        value:
          'Maintain structured employee evaluation records, automate audit logging, calculate average ratings, and identify top performers eligible for promotion.',
      },
      {
        label: 'Business Problem',
        value:
          'Organizations need centralized, queryable historical evaluation tracking across departments to replace scattered reviews and support objective promotion decisions.',
      },
      {
        label: 'SQL Techniques',
        value:
          '1:M Relational Schema (Primary & Foreign Keys), INNER JOINs, Aggregate Functions (AVG, COUNT), GROUP BY & HAVING, Correlated Subqueries, RANK() & DENSE_RANK(), AFTER INSERT Triggers.',
      },
      {
        label: 'Queries Performed',
        value:
          'Department-wise average ratings, latest review per employee, multi-review employee detection, promotion eligibility (>= 4.5), and full evaluation ranking.',
      },
      {
        label: 'Key Findings',
        value:
          'Across 10 employees and 15 reviews, overall mean rating is 4.26667; Arjun Verma achieved the highest rating (4.9), IT leads departments (4.65 avg) vs Sales (3.60), and 6 evaluations qualify (>= 4.5) for promotion review.',
      },
    ],
    kpis: [
      { label: 'Employees / Reviews', value: '10 / 15' },
      { label: 'Average Rating', value: '4.27 / 5.0' },
      { label: 'Top Dept (IT)', value: '4.65 Avg' },
      { label: 'Top Rating', value: '4.9 (Arjun)' },
    ],
    tools: [
      'MySQL',
      'ER Modeling',
      'JOINs & Subqueries',
      'Window Functions',
      'Triggers',
    ],
    downloadFile: {
      label: 'Download Project Doc (.docx)',
      href: '/files/performance-evaluation-system.docx',
    },
    sqlArtifacts: {
      erDiagram: '/images/sql/image1.png',
      schemaSql: `CREATE TABLE Employees (
  emp_id INT PRIMARY KEY AUTO_INCREMENT,
  emp_name VARCHAR(100) NOT NULL,
  department VARCHAR(50) NOT NULL
);

CREATE TABLE Evaluations (
  evaluation_id INT PRIMARY KEY AUTO_INCREMENT,
  emp_id INT,
  review_date DATE,
  rating DECIMAL(2,1),
  remarks VARCHAR(255),
  FOREIGN KEY (emp_id) REFERENCES Employees(emp_id)
);`,
      queries: [
        {
          title: 'Department-wise Average Rating',
          sql: `SELECT e.department, ROUND(AVG(ev.rating), 2) AS average_rating
FROM Employees e
JOIN Evaluations ev ON e.emp_id = ev.emp_id
GROUP BY e.department;`,
          outputImage: '/images/sql/image11.png',
          caption: 'IT (4.65) and Finance (4.33) lead departmental averages.',
        },
        {
          title: 'Window Function — RANK() Performance Leaderboard',
          sql: `SELECT e.emp_name, ev.rating,
  RANK() OVER (ORDER BY ev.rating DESC) AS performance_rank
FROM Employees e
JOIN Evaluations ev ON e.emp_id = ev.emp_id;`,
          outputImage: '/images/sql/image14.png',
          caption: 'Ranks all 15 evaluations while handling ties cleanly.',
        },
        {
          title: 'Latest Review per Employee (Correlated Subquery)',
          sql: `SELECT * FROM Evaluations e1
WHERE review_date = (
  SELECT MAX(e2.review_date) FROM Evaluations e2
  WHERE e1.emp_id = e2.emp_id
);`,
          outputImage: '/images/sql/image10.png',
          caption: 'Extracts the most recent evaluation cycle per employee.',
        },
        {
          title: 'Promotion Eligibility (>= 4.5) & Audit Trigger',
          sql: `SELECT e.emp_name, ev.rating
FROM Employees e
JOIN Evaluations ev ON e.emp_id = ev.emp_id
WHERE ev.rating >= 4.5;`,
          outputImage: '/images/sql/image13.png',
          caption: '6 evaluation records exceed the 4.5 promotion benchmark.',
        },
      ],
    },
  },
  {
    id: 'powerbi',
    indexLabel: '03 / BUSINESS INTELLIGENCE',
    navLabel: 'Power BI',
    backdropWord: 'POWER BI',
    sectionTitle: 'POWER BI ANALYTICS',
    subtitle: 'Transforming complex datasets into interactive dashboards.',
    projectTitle: 'Global Superstore Sales & Profitability Intelligence',
    summary:
      'Multi-year (2012–2015) executive Power BI dashboard analyzing $12.64M in global sales, 178K units sold, regional market share, segment contribution, top profit-generating customers, and loss-making SKUs.',
    screenshot: '/images/powerbi-dashboard.png',
    screenshotAlt:
      'Vishal Pawar Power BI Global Superstore Sales and Profit Dashboard',
    accentColor: 'amber',
    accentHex: '#f59e0b',
    secondaryHex: '#3b82f6',
    details: [
      {
        label: 'Project Objective',
        value:
          'Provide executive visibility into multi-year global sales, quantity, delivery performance, regional markets, and product-level profitability.',
      },
      {
        label: 'Data Cleaning & Modelling',
        value:
          'Structured order, customer, product, and geographic attributes for 2012–2015 interactive year filtering. [Placeholder: Add Power Query transformation steps]',
      },
      {
        label: 'DAX & KPI Development',
        value:
          'Sum of Sales (12.64M), Sum of Quantity (178K), Average of Average Delivery Days (4.0), and Sum of Profit rankings across Top 10 Customers, Top 5 Profit Products, and Top 5 Loss Products.',
      },
      {
        label: 'Business Findings',
        value:
          'Consumer accounts for 6.51M (~51%) of sales vs Corporate (3.82M / 30.2%) and Home Office (2.3M); Asia Pacific leads markets at 4.04M (31.98%), Canon image... yields 25K profit while Cubify Cube... posts -8.9K loss.',
      },
    ],
    kpis: [
      { label: 'Sum of Sales', value: '12.64M' },
      { label: 'Sum of Quantity', value: '178K' },
      { label: 'Avg Delivery Days', value: '4.0 Days' },
      { label: 'Top Market (APAC)', value: '31.98%' },
    ],
    tools: [
      'Power BI',
      'Interactive Slicers',
      'Bing Geo Map',
      'KPI Cards',
      'Profit/Loss Ranking',
    ],
  },
  {
    id: 'tableau',
    indexLabel: '04 / DATA VISUALIZATION',
    navLabel: 'Tableau',
    backdropWord: 'TABLEAU',
    sectionTitle: 'TABLEAU ANALYTICS',
    subtitle: 'Discovering business patterns through data visualization.',
    projectTitle: 'HR Attrition Reduction Dashboard',
    summary:
      'People analytics Tableau dashboard examining 1,470 employee records to uncover how overtime, business travel, job satisfaction, environment satisfaction, job role compensation, and marital status correlate with attrition.',
    screenshot: '/images/tableau-dashboard.png',
    screenshotAlt:
      'Vishal Pawar Tableau HR Attrition Reduction Dashboard',
    accentColor: 'orange',
    accentHex: '#f97316',
    secondaryHex: '#38bdf8',
    details: [
      {
        label: 'Project Objective',
        value:
          'Identify operational and workplace drivers of employee attrition across a 1,470-person workforce to inform retention strategies.',
      },
      {
        label: 'Data Preparation',
        value:
          'Aggregated employee satisfaction ratings, tenure, monthly income, overtime flags, travel frequency, and demographic cohorts. [Placeholder: Add Tableau Prep / calculated field details]',
      },
      {
        label: 'Visualization Techniques',
        value:
          'KPI Banner, Stacked Bar Charts (Overtime & Travel vs Attrition), Faceted Satisfaction Columns, Matrix Heatmap, Horizontal Bar Ranking by Role, and Attrition Share Pie Chart.',
      },
      {
        label: 'Key Findings',
        value:
          'Overtime employees exhibit sharply higher attrition (127 attrited vs 289 retained) compared to non-overtime staff (110 vs 944); Single employees represent 50.63% of attrition (Married 35.44%, Divorced 13.92%), while workforce averages stand at 2.6 Job Satisfaction and 7.0 Years at Company.',
      },
    ],
    kpis: [
      { label: 'Total Employees', value: '1,470' },
      { label: 'Avg Job Satisfaction', value: '2.6 / 4.0' },
      { label: 'Avg Tenure', value: '7.0 Yrs' },
      { label: 'Overtime Attrition', value: '127 Staff' },
    ],
    tools: [
      'Tableau',
      'Stacked Bars',
      'Matrix Heatmaps',
      'Workforce KPIs',
      'Cohort Segmentation',
    ],
  },
];
