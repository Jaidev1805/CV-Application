import { useState } from "react";
import "../styles/experience.css";

function Experience({ CompanyName, setCompanyName, Position, setPosition, FDuration, setFDuration, TDuration, setTDuration, ExperienceList, setExperienceList }) {

    const [isEditing, setIsEditing] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    function handleSubmit() {
        if (!CompanyName || !Position || !FDuration || !TDuration) {
            alert("Please fill all fields in Experience Section");
            return;
        }
        setExperienceList([...ExperienceList, { CompanyName, Position, FDuration, TDuration }]);

        setCompanyName("");
        setPosition("");
        setFDuration("");
        setTDuration("");

        setIsEditing(false);
        setIsAdding(false);
    }

    function handleAdd() {
        setIsAdding(true);
        setIsEditing(true);
    }

    function handleDelete(index) {
        const newList = [...ExperienceList];
        newList.splice(index, 1);
        setExperienceList(newList);
    }

    if (isEditing || isAdding) {
        return (
            <section className="experience-card">
                <div className="experience-card__header">
                    <p className="experience-card__eyebrow">Professional</p>
                    <h2>{isAdding ? "Add Experience" : "Experience"}</h2>
                </div>

                <div className="experience-form">
                    <label className="experience-field">
                        <span>Company Name</span>
                        <input
                            placeholder="Enter company name"
                            value={CompanyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                        />
                    </label>

                    <label className="experience-field">
                        <span>Position</span>
                        <input
                            placeholder="Enter your position"
                            value={Position}
                            onChange={(e) => setPosition(e.target.value)}
                        />
                    </label>

                    <label className="experience-field">
                        <span>Duration</span>
                        <input
                            type="date"
                            placeholder="From"
                            value={FDuration}
                            onChange={(e) => setFDuration(e.target.value)}
                        />
                        <input
                            type="date"
                            placeholder="To"
                            value={TDuration}
                            onChange={(e) => setTDuration(e.target.value)}
                        />
                    </label>
                </div>

                <button className="experience-button" onClick={handleSubmit}>Save Experience</button>
            </section>
        );
    }

    return (
        <section className="experience-card">
            <div className="experience-card__header">
                <p className="experience-card__eyebrow">Professional</p>
                <h2>Experience</h2>
            </div>

            <div className="experience-display">
                {ExperienceList.length > 0 ? (
                    ExperienceList.map((exp, index) => (
                        <div key={index} style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #e2e8f0" }}>
                            <div className="experience-display__row" style={{ marginBottom: "5px", display: "flex", justifyContent: "space-between" }}>
                                <div>
                                    <span style={{ marginRight: "10px" }}>Company:</span>
                                    <b>{exp.CompanyName}</b>
                                </div>
                                <button
                                    onClick={() => handleDelete(index)}
                                    style={{
                                        background: "transparent",
                                        color: "#ef4444",
                                        border: "none",
                                        cursor: "pointer",
                                        fontSize: "0.9rem",
                                        fontWeight: "600",
                                        padding: "0"
                                    }}
                                >
                                    Remove
                                </button>
                            </div>
                            <div className="experience-display__row" style={{ marginBottom: "5px" }}>
                                <span style={{ marginRight: "10px" }}>Position:</span>
                                <span>{exp.Position}</span>
                            </div>
                            <div className="experience-display__row">
                                <span style={{ marginRight: "10px" }}>Duration:</span>
                                <span>{exp.FDuration} to {exp.TDuration}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ color: "#777", marginBottom: "10px" }}>No experiences added.</p>
                )}
            </div>
            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button className="experience-button experience-button--secondary" onClick={handleAdd}>Add Experience</button>
            </div>
        </section>
    );
}

export default Experience;