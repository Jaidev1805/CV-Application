import { useState } from "react";
import "../styles/general.css";

function General({ Name, setName, Email, setEmail, Phone, setPhone, Summary, setSummary, city, setCity, skill, setSkill }) {

    const [isEditing, setIsEditing] = useState(true);

    function handleSubmit() {
        if (!Name || !Email || !Phone || !Summary || !city || !skill) {
            alert("Please fill all fields in General Section");
            return;
        }
        setIsEditing(false);
    }

    function handleEdit() {
        setIsEditing(true);
    }

    if (isEditing) {
        return (
            <section className="general-card">
                <div className="general-card__header">
                    <p className="general-card__eyebrow">Profile</p>
                    <h2>General Information</h2>
                </div>

                <div className="general-form">
                    <label className="general-field">
                        <span>Name</span>
                        <input
                            placeholder="Enter your full name"
                            value={Name}
                            onChange={(e) => setName(e.target.value)}
                        />
                    </label>

                    <label className="general-field">
                        <span>Email</span>
                        <input
                            placeholder="Enter your email"
                            value={Email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                    </label>

                    <label className="general-field">
                        <span>Phone</span>
                        <input
                            placeholder="Enter your phone number"
                            value={Phone}
                            onChange={(e) => setPhone(e.target.value)}
                        />
                    </label>
                    <label className="general-field">
                        <span>Summary</span>
                        <textarea
                            placeholder="Enter your summary"
                            value={Summary}
                            onChange={(e) => setSummary(e.target.value)}
                        />
                    </label>
                    <label className="general-field">
                        <span>City</span>
                        <input
                            placeholder="Enter your city"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                    </label>
                    <label className="general-field">
                        <span>Skill</span>
                        <input
                            placeholder="Enter your skill"
                            value={skill}
                            onChange={(e) => setSkill(e.target.value)}
                        />
                    </label>
                </div>

                <button className="general-button" onClick={handleSubmit}>Submit</button>
            </section>
        );
    }

    return (
        <section className="general-card">
            <div className="general-card__header">
                <p className="general-card__eyebrow">Profile</p>
                <h2>General Information</h2>
            </div>

            <div className="general-display">
                <div className="general-display__row">
                    <span>Name</span>
                    <p>{Name}</p>
                </div>
                <div className="general-display__row">
                    <span>Email</span>
                    <p>{Email}</p>
                </div>
                <div className="general-display__row">
                    <span>Phone</span>
                    <p>{Phone}</p>
                </div>
                <div className="general-display__row">
                    <span>Summary</span>
                    <p>{Summary}</p>
                </div>
                <div className="general-display__row">
                    <span>City</span>
                    <p>{city}</p>
                </div>
                <div className="general-display__row">
                    <span>Skill</span>
                    <p>{skill}</p>
                </div>
            </div>

            <button className="general-button general-button--secondary" onClick={handleEdit}>Edit</button>
        </section>
    );
}

export default General;
