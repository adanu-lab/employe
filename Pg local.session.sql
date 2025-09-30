CREATE TABLE evaluations (
    evaluation_id SERIAL PRIMARY KEY,
    employee_id INT NOT NULL REFERENCES employees(employee_id),
    criteria_id INT NOT NULL REFERENCES criteria(criteria_id),
    year INT NOT NULL CHECK(year >= 2000),
    month INT CHECK(month >= 1 AND month <= 12),
    week INT CHECK(week >= 1 AND week <= 53),
    target NUMERIC(10,2) DEFAULT 0,
    achievement NUMERIC(10,2) DEFAULT 0,
    score NUMERIC(10,2) GENERATED ALWAYS AS (achievement / NULLIF(target,0) * weight) STORED,
    weight NUMERIC(5,2) NOT NULL DEFAULT 0,
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW(),
    UNIQUE(employee_id, criteria_id, year, month, week)
);
