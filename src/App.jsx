import { useState } from "react";
import "./App.css";
import Education from "./components/educational";
import Experience from "./components/experience";
import General from "./components/general";
import ViewCV from "./components/view";

function App() {
    const [Name, setName] = useState("");
    const [Email, setEmail] = useState("");
    const [Phone, setPhone] = useState("");
    const [Summary, setSummary] = useState("");
    const [city, setCity] = useState("");
    const [skill, setSkill] = useState("");

    const [SchoolName, setSchoolName] = useState("");
    const [Degree, setDegree] = useState("");
    const [Duration, setDuration] = useState("");
    const [EducationList, setEducationList] = useState([]);

    const [CompanyName, setCompanyName] = useState("");
    const [Position, setPosition] = useState("");
    const [FDuration, setFDuration] = useState("");
    const [TDuration, setTDuration] = useState("");
    const [ExperienceList, setExperienceList] = useState([]);

    return (
        <main className="resume-page">
            <div className="Flex-box">
                <div className="resume-page__sections">
                    <div className="resume-page__intro">
                        <p className="resume-page__eyebrow">CV Builder</p>
                        <h1>Create Your Resume</h1>
                        <p className="resume-page__text">
                            Add your personal details, education, and work experience to create your Resume.
                        </p>
                    </div>
                    <General
                        Name={Name} setName={setName}
                        Email={Email} setEmail={setEmail}
                        Phone={Phone} setPhone={setPhone}
                        Summary={Summary} setSummary={setSummary}
                        city={city} setCity={setCity}
                        skill={skill} setSkill={setSkill}
                    />
                    <Education
                        SchoolName={SchoolName} setSchoolName={setSchoolName}
                        Degree={Degree} setDegree={setDegree}
                        Duration={Duration} setDuration={setDuration}
                        EducationList={EducationList} setEducationList={setEducationList}
                    />
                    <Experience
                        CompanyName={CompanyName} setCompanyName={setCompanyName}
                        Position={Position} setPosition={setPosition}
                        FDuration={FDuration} setFDuration={setFDuration}
                        TDuration={TDuration} setTDuration={setTDuration}
                        ExperienceList={ExperienceList} setExperienceList={setExperienceList}
                    />
                </div>
                <ViewCV
                    Name={Name} Email={Email} Phone={Phone} city={city} skill={skill} Summary={Summary}
                    SchoolName={SchoolName} Degree={Degree} Duration={Duration}
                    CompanyName={CompanyName} Position={Position} FDuration={FDuration} TDuration={TDuration}
                    ExperienceList={ExperienceList} EducationList={EducationList}
                />
            </div>
        </main>
    );
}

export default App;
