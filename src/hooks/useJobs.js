import { useState, useMemo, useCallback } from "react";
import { JOBS } from "../data/jobs.mock";

export function useJobs() {
    const [keyword, setKeyword] = useState("");
    const [selectedTypes, setSelectedTypes] = useState([]);
    const [selectedExperience, setSelectedExperience] = useState([]);
    const [sortBy, setSortBy] = useState("newest");
    const [isLoading, setIsLoading] = useState(false);

    const filteredJobs = useMemo(() => {
        let result = [...JOBS];

        if (keyword.trim()) {
            const kw = keyword.toLowerCase();
            result = result.filter(
                (j) =>
                    j.title.toLowerCase().includes(kw) ||
                    j.company.toLowerCase().includes(kw) ||
                    j.tags.some((t) => t.toLowerCase().includes(kw)) ||
                    j.location.toLowerCase().includes(kw)
            );
        }

        if (selectedTypes.length > 0) {
            result = result.filter((j) => selectedTypes.includes(j.type));
        }

        if (selectedExperience.length > 0) {
            result = result.filter((j) => selectedExperience.includes(j.experience));
        }

        if (sortBy === "newest") {
            result = result.sort((a, b) => a.id - b.id);
        } else if (sortBy === "salary") {
            result = result.sort((a, b) =>
                parseInt(b.salary.replace(/\D/g, "")) - parseInt(a.salary.replace(/\D/g, ""))
            );
        }

        return result;
    }, [keyword, selectedTypes, selectedExperience, sortBy]);

    const toggleType = useCallback((type) => {
        setSelectedTypes((prev) =>
            prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
        );
    }, []);

    const toggleExperience = useCallback((exp) => {
        setSelectedExperience((prev) =>
            prev.includes(exp) ? prev.filter((e) => e !== exp) : [...prev, exp]
        );
    }, []);

    const clearFilters = useCallback(() => {
        setSelectedTypes([]);
        setSelectedExperience([]);
        setKeyword("");
    }, []);

    const searchJobs = useCallback((kw) => {
        setIsLoading(true);
        setKeyword(kw);
        setTimeout(() => setIsLoading(false), 500);
    }, []);

    const getJobById = useCallback((id) => {
        return JOBS.find((j) => j.id === Number(id)) || null;
    }, []);

    const featuredJobs = useMemo(() => JOBS.filter((j) => j.featured), []);

    const activeFilterCount = selectedTypes.length + selectedExperience.length;

    return {
        jobs: filteredJobs,
        featuredJobs,
        keyword,
        setKeyword,
        selectedTypes,
        selectedExperience,
        sortBy,
        setSortBy,
        isLoading,
        toggleType,
        toggleExperience,
        clearFilters,
        searchJobs,
        getJobById,
        activeFilterCount,
    };
}

export function useAppliedJobs() {
    const [appliedJobs, setAppliedJobs] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem("appliedJobs") || "[]");
        } catch {
            return [];
        }
    });

    const applyToJob = useCallback((job) => {
        setAppliedJobs((prev) => {
            const exists = prev.find((j) => j.id === job.id);
            if (exists) return prev;
            const updated = [...prev, { ...job, appliedAt: new Date().toLocaleDateString() }];
            localStorage.setItem("appliedJobs", JSON.stringify(updated));
            return updated;
        });
    }, []);

    const isApplied = useCallback(
        (jobId) => appliedJobs.some((j) => j.id === Number(jobId)),
        [appliedJobs]
    );

    const withdrawApplication = useCallback((jobId) => {
        setAppliedJobs((prev) => {
            const updated = prev.filter((j) => j.id !== jobId);
            localStorage.setItem("appliedJobs", JSON.stringify(updated));
            return updated;
        });
    }, []);

    return { appliedJobs, applyToJob, isApplied, withdrawApplication };
}