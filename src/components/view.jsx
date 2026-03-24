import "../styles/view.css";

function ViewCV({ Name, Email, Phone, SchoolName, Summary, city, skill, Degree, Duration, CompanyName, Position, FDuration, TDuration, ExperienceList, EducationList }) {
    return (
        <div className="CV-Preview-Container">
            <div className="CV-Sheet__header-text">
                <h2>Resume Preview</h2>
            </div>
            <div className="CV-Sheet__body">
                <div className="resume-header">
                    <h1>{Name || "Example Name"}</h1>
                    <div className="resume-contact">
                        <span>{Email || "Example@email.com"}</span>
                        <span>•</span>
                        <span>{Phone || "(555) 555-5555"}</span>
                        <span>•</span>
                        <span>{city || "Example City"}</span>
                    </div>
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Summary</h3>
                    <p>{Summary || "Example Summary"}</p>
                </div>
                <div className="resume-section">
                    <h3 className="resume-section-title">Skills</h3>
                    <p>{skill || "Example Skill"}</p>
                </div>
                <div className="resume-section">
                    <h3 className="resume-section-title">Professional Experience</h3>

                    {ExperienceList && ExperienceList.map((exp, index) => (
                        <div className="resume-item" key={`exp-${index}`}>
                            <div className="resume-item-header">
                                <span className="resume-company">{exp.CompanyName}</span>
                                <span className="resume-duration">
                                    {exp.FDuration || exp.TDuration ? `${exp.FDuration} - ${exp.TDuration}` : ""}
                                </span>
                            </div>
                            <p className="resume-position">{exp.Position}</p>
                        </div>
                    ))}

                    {(CompanyName || Position || FDuration || TDuration) && (
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-company">{CompanyName || "Example Company"}</span>
                                <span className="resume-duration">
                                    {FDuration || TDuration ? `${FDuration} - ${TDuration}` : "Mar 2020 - Present"}
                                </span>
                            </div>
                            <p className="resume-position">{Position || "Web Developer"}</p>
                        </div>
                    )}

                    {(!ExperienceList || ExperienceList.length === 0) && !(CompanyName || Position || FDuration || TDuration) && (
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-company">Example Company</span>
                                <span className="resume-duration">Mar 2020 - Present</span>
                            </div>
                            <p className="resume-position">Web Developer</p>
                        </div>
                    )}
                </div>

                <div className="resume-section">
                    <h3 className="resume-section-title">Education</h3>

                    {EducationList && EducationList.map((edu, index) => (
                        <div className="resume-item" key={`edu-${index}`}>
                            <div className="resume-item-header">
                                <span className="resume-school">{edu.SchoolName}</span>
                                <span className="resume-duration">{edu.Duration}</span>
                            </div>
                            <p className="resume-degree">{edu.Degree}</p>
                        </div>
                    ))}

                    {(SchoolName || Degree || Duration) && (
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-school">{SchoolName || "University of Science"}</span>
                                <span className="resume-duration">{Duration || "2016 - 2020"}</span>
                            </div>
                            <p className="resume-degree">{Degree || "Bachelor of Science in Computer Science"}</p>
                        </div>
                    )}

                    {(!EducationList || EducationList.length === 0) && !(SchoolName || Degree || Duration) && (
                        <div className="resume-item">
                            <div className="resume-item-header">
                                <span className="resume-school">University of Science</span>
                                <span className="resume-duration">2016 - 2020</span>
                            </div>
                            <p className="resume-degree">Bachelor of Science in Computer Science</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}

export default ViewCV;