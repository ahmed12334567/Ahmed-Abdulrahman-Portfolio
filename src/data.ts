export const site = { name: 'Ahmed Abdulrahman', email: 'ahmedqabdulrahman123@gmail.com', github: 'https://github.com/ahmed12334567', linkedin: 'https://www.linkedin.com/in/ahmed-abdulrahman-aa04493a1/' } as const;
export interface Project {
    title: string;
    category: string;
    description: string;
    tags: string[];
    repoUrl: string;
    visual: 'chat' | 'library' | 'commerce';
    features: string[];
    decisions: {
        title: string;
        detail: string;
    }[];
}
// Facts and repository links preserved from the original portfolio.
export const projects: Project[] = [
    { title: 'RealtimeChat', category: 'REAL-TIME COMMUNICATION', visual: 'chat', description: 'A real-time messaging backend that keeps conversations connected, with rooms, typing indicators, and online presence.', tags: ['Socket.IO', 'Node.js', 'TypeScript', 'Express'], repoUrl: 'https://github.com/ahmed12334567/Real-time-chat', features: ['Room-based conversations', 'Typing indicators & online presence', 'JWT socket authentication'], decisions: [
            { title: 'Conversation isolation', detail: 'Socket.IO rooms keep conversation events scoped to their participants.' },
            { title: 'Authentication at the connection', detail: 'JWT middleware validates the socket handshake before a connection is accepted.' },
            { title: 'A deliberate starting point', detail: 'An in-memory presence store keeps the initial setup simple. Multiple server instances would need shared presence storage.' },
        ] },
    { title: 'Library Management API', category: 'AUTHENTICATION & DATA', visual: 'library', description: 'A REST API for books, borrowing, and library operations, with secure authentication and clearly defined user roles.', tags: ['Node.js', 'Express', 'PostgreSQL', 'JWT'], repoUrl: 'https://github.com/ahmed12334567/Library-Management', features: ['Book management & borrowing workflows', 'Access & refresh token authentication', 'Role-based access & email verification'], decisions: [
            { title: 'Layered access control', detail: 'Role-based middleware separates member, librarian, and administrator permissions.' },
            { title: 'A considered auth lifecycle', detail: 'Access and refresh tokens support authenticated sessions with token rotation.' },
            { title: 'Consistency at the data layer', detail: 'Database constraints support borrowing rules alongside the application logic.' },
        ] },
    { title: 'CommerceCore', category: 'COMMERCE & BUSINESS LOGIC', visual: 'commerce', description: 'An e-commerce REST API connecting a product catalog, shopping cart, order lifecycle, and checkout flow.', tags: ['TypeScript', 'Express', 'MySQL', 'REST'], repoUrl: 'https://github.com/ahmed12334567/B2B-Store', features: ['Product catalog & categories', 'Cart, orders & checkout integration', 'Inventory tracking & audit schema'], decisions: [
            { title: 'Orders as a unit of work', detail: 'Database transactions keep order placement and inventory updates consistent.' },
            { title: 'Validate at the boundary', detail: 'An express-validator layer validates and sanitizes incoming request bodies.' },
            { title: 'Queries inform the schema', detail: 'Composite indexes support product queries that filter by category and sort by date.' },
        ] },
];
export const stackGroups = [
    { name: 'Backend', icon: 'server', title: 'Where the logic lives.', description: 'The foundation I use to build APIs and real-time features.', items: [
            { name: 'Node.js', mark: 'JS', color: '#83c972', note: 'JavaScript runtime' }, { name: 'TypeScript', mark: 'TS', color: '#659cff', note: 'Clarity through types' }, { name: 'Express.js', mark: 'ex', color: '#e1e5ee', note: 'API & middleware' }, { name: 'Socket.IO', mark: '↯', color: '#bba6ff', note: 'Real-time connections' }, { name: 'JavaScript', mark: 'JS', color: '#e8cd70', note: 'The language underneath' },
        ] },
    { name: 'Databases', icon: 'database', title: 'A place for every relationship.', description: 'Relational data, thoughtful schemas, and queries with purpose.', items: [{ name: 'PostgreSQL', mark: 'Pg', color: '#7dacf1', note: 'Relational database' }, { name: 'MySQL', mark: 'My', color: '#73c6d9', note: 'Relational database' }] },
    { name: 'Auth & security', icon: 'shield', title: 'Trust starts at the boundary.', description: 'Authentication and authorization patterns used in my projects.', items: [{ name: 'JWT', mark: '✳', color: '#b79bff', note: 'Token authentication' }, { name: 'Role-based access', mark: 'RB', color: '#72cdba', note: 'Explicit permissions' }, { name: 'Password hashing', mark: '#', color: '#90aaff', note: 'Security fundamentals' }] },
    { name: 'Tools & workflow', icon: 'terminal', title: 'From an idea to a request.', description: 'Tools I use to version code, test endpoints, and work through problems.', items: [{ name: 'Git', mark: 'git', color: '#ee9c89', note: 'Version control' }, { name: 'GitHub', mark: 'GH', color: '#d3d9e6', note: 'Code & collaboration' }, { name: 'Postman', mark: 'P', color: '#eea17c', note: 'API development' }, { name: 'REST APIs', mark: '{ }', color: '#78d1c2', note: 'Resource-oriented design' }] },
];
export const principles = [
    { icon: 'layers', title: 'Clarity over complexity.', text: 'Readable, maintainable code with clear responsibilities. A codebase should make the next change easier.' },
    { icon: 'route', title: 'APIs with intention.', text: 'Consistent resources, useful errors, and validated inputs. Interfaces that make sense to the people using them.' },
    { icon: 'shield', title: 'Care at every layer.', text: 'Thoughtful data models, explicit permissions, and security awareness from the first request to the last write.' },
    { icon: 'spark', title: 'Always a student.', text: 'Ask better questions. Work through the problem. Learn from the tradeoffs, and bring that understanding to the next build.' },
];
