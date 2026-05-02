import { JOBS, COMPANIES } from "../data/jobs.mock";

const delay = (ms) => new Promise((res) => setTimeout(res, ms));

export const jobsApi = {
    async getAll() {
        await delay(600);
        return { data: JOBS, total: JOBS.length };
    },

    async getById(id) {
        await delay(400);
        const job = JOBS.find((j) => j.id === Number(id));
        if (!job) throw new Error("Job not found");
        return { data: job };
    },

    async search(query) {
        await delay(500);
        const q = query.toLowerCase();
        const results = JOBS.filter(
            (j) =>
                j.title.toLowerCase().includes(q) ||
                j.company.toLowerCase().includes(q) ||
                j.location.toLowerCase().includes(q)
        );
        return { data: results, total: results.length };
    },
};

export const companiesApi = {
    async getAll() {
        await delay(400);
        return { data: COMPANIES, total: COMPANIES.length };
    },
};

export const authApi = {
    async login(credentials) {
        await delay(800);
        if (credentials.email && credentials.password) {
            return {
                data: {
                    token: "mock-jwt-token-xyz-123",
                    user: {
                        id: 1,
                        name: "Ashan Perera",
                        email: credentials.email,
                        avatar: "AP",
                    },
                },
            };
        }
        throw new Error("Invalid credentials");
    },

    async register(data) {
        await delay(900);
        if (data.email && data.password && data.name) {
            return {
                data: {
                    token: "mock-jwt-token-new-456",
                    user: {
                        id: 2,
                        name: data.name,
                        email: data.email,
                        avatar: data.name.slice(0, 2).toUpperCase(),
                    },
                },
            };
        }
        throw new Error("Registration failed");
    },
};