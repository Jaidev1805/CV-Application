import { useState } from "react";
import "../styles/educational.css";

function Education({ SchoolName, setSchoolName, Degree, setDegree, Duration, setDuration, EducationList, setEducationList }) {

    const [isEditing, setIsEditing] = useState(true);
    const [isAdding, setIsAdding] = useState(false);

    function handleSubmit() {
        if (!SchoolName || !Degree || !Duration) {
            alert("Please fill all fields");
            return;
        }
        setEducationList([...EducationList, { SchoolName, Degree, Duration }]);

        setSchoolName("");
        setDegree("");
        setDuration("");

        setIsEditing(false);
        setIsAdding(false);
    }

    function handleAdd() {
        setIsAdding(true);
        setIsEditing(true);
    }

    function handleDelete(index) {
        const newList = [...EducationList];
        newList.splice(index, 1);
        setEducationList(newList);
    }

    if (isEditing || isAdding) {
        return (
            <section className="education-card">
                <div className="education-card__header">
                    <p className="education-card__eyebrow">Background</p>
                    <h2>Education</h2>
                </div>

                <div className="education-form">
                    <label className="education-field">
                        <span>School Name</span>
                        <input
                            placeholder="Enter your school or university"
                            value={SchoolName}
                            onChange={(e) => setSchoolName(e.target.value)}
                        />
                    </label>

                    <label className="education-field">
                        <span>Degree</span>
                        <input
                            placeholder="Enter your degree or program"
                            value={Degree}
                            onChange={(e) => setDegree(e.target.value)}
                        />
                    </label>

                    <label className="education-field">
                        <span>Duration</span>
                        <input
                            placeholder="YYYY - YYYY"
                            value={Duration}
                            onChange={(e) => setDuration(e.target.value)}
                        />
                    </label>
                </div>

                <button className="education-button" onClick={handleSubmit}>Submit</button>
            </section>
        );
    }

    return (
        <section className="education-card">
            <div className="education-card__header">
                <p className="education-card__eyebrow">Background</p>
                <h2>Education</h2>
                <p className="education-card__description">
                    Review your academic details before making changes.
                </p>
            </div>

            <div className="education-display">
                {EducationList.length > 0 ? (
                    EducationList.map((edu, index) => (
                        <div key={index} style={{ marginBottom: "1rem", paddingBottom: "1rem", borderBottom: "1px solid #e2e8f0" }}>
                            <div className="education-display__row" style={{ marginBottom: "5px", display: "flex", justifyContent: "space-between" }}>
                                <div>
                                    <span style={{ marginRight: "10px" }}>School Name:</span>
                                    <b>{edu.SchoolName}</b>
                                </div>
                                <button
                                    onClick={() => handleDelete(index)}
                                    style={{ background: "transparent", color: "#ef4444", border: "none", cursor: "pointer", fontSize: "0.9rem", fontWeight: "600", padding: "0" }}
                                >
                                    Remove
                                </button>
                            </div>
                            <div className="education-display__row" style={{ marginBottom: "5px" }}>
                                <span style={{ marginRight: "10px" }}>Degree:</span>
                                <span>{edu.Degree}</span>
                            </div>
                            <div className="education-display__row">
                                <span style={{ marginRight: "10px" }}>Duration:</span>
                                <span>{edu.Duration}</span>
                            </div>
                        </div>
                    ))
                ) : (
                    <p style={{ color: "#777", marginBottom: "10px" }}>No education added.</p>
                )}
            </div>

            <div style={{ display: "flex", gap: "10px", marginTop: "15px" }}>
                <button className="education-button education-button--secondary" onClick={handleAdd}>Add Education</button>
            </div>
        </section>
    );
}

export default Education;
