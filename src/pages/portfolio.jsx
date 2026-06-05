import React, { useState } from 'react';
import NavDes from '../Components/navdes';
import Label from '../Components/Label';
import { Eye, ChevronDown } from 'lucide-react';
import './portfolio.css';

const avatar     = 'https://www.figma.com/api/mcp/asset/d02971e6-a697-4ce4-862b-596b8821f5d9';
const portImg1   = 'https://www.figma.com/api/mcp/asset/67299058-74e8-4ade-a9ad-661cfcf1002f';
const portImg2   = 'https://www.figma.com/api/mcp/asset/6388c4a7-9492-444c-969f-eaf599f829e3';
const portImg3   = 'https://www.figma.com/api/mcp/asset/15ff33fb-dba4-4c9e-86e7-29fcf23b6eb0';
const vecDecor   = 'https://www.figma.com/api/mcp/asset/aeb4ce3f-7dee-42b8-b578-2454bbeec60f';
const icoFigma   = 'https://www.figma.com/api/mcp/asset/4f2de24b-5e8d-4678-a42a-d4a82682a171';
const icoPs      = 'https://www.figma.com/api/mcp/asset/dcd8f0ca-2aba-4be9-9988-2c030476ad60';
const icoCloud1  = 'https://www.figma.com/api/mcp/asset/385fa20b-bc81-4ef2-b871-13c3e6e70f1a';
const icoCloud2  = 'https://www.figma.com/api/mcp/asset/dedba32f-481d-4225-b864-f1f0e1d6ef8d';
const icoVscode  = 'https://www.figma.com/api/mcp/asset/f0c36426-7940-4a02-9c2b-19e68f7e796a';
const icoNotif   = 'https://www.figma.com/api/mcp/asset/d9f9a870-bceb-436a-8fd4-5502e01e9a51';
const icoUrg     = 'https://www.figma.com/api/mcp/asset/033607b9-d714-47d5-8394-49f1143a358c';
const icoMsg     = 'https://www.figma.com/api/mcp/asset/522d0914-0b8d-4024-82e3-bc536b70fa18';
const icoSearch  = 'https://www.figma.com/api/mcp/asset/56b19069-39f7-4d49-8bca-613066132f1c';
const icoStar    = 'https://www.figma.com/api/mcp/asset/67522eb9-8491-4f6c-913f-1a8e1f644652';
const icoArrow   = 'https://www.figma.com/api/mcp/asset/e21ee803-23fe-4649-8d02-5ce759455801';
const icoHelp    = 'https://www.figma.com/api/mcp/asset/d3f01d46-50d0-477a-bc4d-1a2b2812b2f7';

const tabs = ['Overview', 'Upload a Design', 'Edit Information', 'View My Analytics'];

const experience = [
    { role: 'UX Strategist',      company: 'Linkedin',   date: 'Oct 2024-Sep 2025' },
    { role: 'UX Researcher',      company: 'Pinterest',  date: 'Oct 2024-Sep 2025' },
    { role: 'Interaction Designer', company: 'Facebook', date: 'Oct 2024-Sep 2025' },
    { role: 'UX Strategy',        company: 'Instagram',  date: 'Oct 2024-Sep 2025' },
    { role: 'UX Strategy',        company: 'Linkedin',   date: 'Oct 2024-Sep 2025' },
];

const Portfolio = () => {
    const [activeTab, setActiveTab] = useState('Overview');

    return (
        <div className="portwrap">
            <NavDes
                avatar={avatar}
                searchIcon={icoSearch}
                urgentIcon={icoUrg}
                notifIcon={icoNotif}
                msgIcon={icoMsg}
            />

            <div className="portsubnav row">
                <div className="portabs row">
                    {tabs.map(tab => (
                        <div
                            key={tab}
                            className={`porttab ${activeTab === tab ? 'porttabact' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {activeTab === tab && <div className="porttaball" />}
                            <p>{tab}</p>
                        </div>
                    ))}
                </div>
                <div className="portclientbtn row">
                    <Eye size={20} color="var(--White)" />
                    <p>Client View</p>
                </div>
            </div>

            <div className="portdivider" />

            <div className="portgrid">

                <div className="portleft col">
                    <div className="porthero col">
                        <div className="portheroags row">
                            <Label text="✦ Junior Designer" />
                            <Label text="2 Years of Experience" />
                        </div>
                        <div className="portheroles row">
                            <p className="portherole">Industrial Designer</p>
                            <div className="portrolediv" />
                            <p className="portherole">UX/UI Designer</p>
                        </div>
                        <h2 className="portheroname s1">Hi👋, it's Karim Ahmed</h2>
                        <div className="portdivider" />
                        <p className="portdesc s4">For the second major, pair Industrial Design with Product Design — it is the most common companion major to Industrial because product design bridges the physical and digital worlds.</p>
                    </div>

                    <div className="portcard portpurple col">
                        <div className="portcardhead row">
                            <div className="portcardtit row">
                                <h3 className="s2">Portfolio</h3>
                                <img src={icoArrow} alt="" className="portarrow" />
                            </div>
                            <div className="portfilter row">
                                <p className="s2">All</p>
                                <ChevronDown size={20} color="var(--White)" />
                            </div>
                        </div>
                        <div className="portimgs">
                            <img src={portImg1} alt="" className="portpimg portpimg1" />
                            <img src={portImg2} alt="" className="portpimg portpimg2" />
                            <img src={portImg3} alt="" className="portpimg portpimg3" />
                            <img src={vecDecor} alt="" className="portvec" />
                        </div>
                    </div>

                    <div className="portcard row">
                        <div className="portcardtit row">
                            <h3 className="s2">Tools I Use</h3>
                            <img src={icoArrow} alt="" className="portarrow" />
                        </div>
                        <div className="porttools row">
                            <img src={icoFigma} alt="Figma" className="porttool" />
                            <img src={icoPs}    alt="Photoshop" className="porttool" />
                        </div>
                    </div>

                    <div className="portcard row">
                        <div className="portcardtit row">
                            <h3 className="s2">Cloud-Based</h3>
                            <img src={icoArrow} alt="" className="portarrow" />
                        </div>
                        <div className="porttools row">
                            <img src={icoCloud1} alt="" className="porttool" />
                            <img src={icoCloud2} alt="" className="porttool" />
                        </div>
                    </div>

                    <div className="portcard row">
                        <div className="portcardtit row">
                            <h3 className="s2">Coding Skills</h3>
                            <img src={icoArrow} alt="" className="portarrow" />
                        </div>
                        <div className="porttools row">
                            <img src={icoVscode} alt="VSCode" className="porttool" />
                        </div>
                    </div>
                </div>

                <div className="portright col">
                    <div className="portprofile col center">
                        <div className="portavt">
                            <img src={avatar} alt="profile" />
                        </div>
                        <div className="portstats row center">
                            <div className="portrating row center">
                                <img src={icoStar} alt="★" className="portstarico" />
                                <p className="s2" style={{ color: '#019e30' }}>4.5</p>
                            </div>
                            <div className="portstdiv" />
                            <div className="portprojects col center">
                                <p className="portprojnum s1 purp">+125</p>
                                <p className="s4 whit">Projects</p>
                            </div>
                        </div>
                    </div>

                    <div className="portcurrent col">
                        <div className="portcurrenthead row">
                            <h3 className="s2">UX Researcher</h3>
                            <Label text="Sep 2025 - Present" />
                        </div>
                        <div className="portdivider" />
                        <ul className="portbullets col">
                            <li><p className="s4">Conducted 12 user interviews to identify pain points in the onboarding flow, reducing drop-off rate by 40%</p></li>
                            <li><p className="s4">Led a mixed-methods research study combining diary studies and usability testing for a Cairo-based IoT startup</p></li>
                        </ul>
                    </div>

                    <div className="portexp col">
                        <h3 className="s2">Experience</h3>
                        <div className="portdivider" />
                        {experience.map((exp, i) => (
                            <div key={i} className="portexpitem col">
                                <div className="portexprow row">
                                    <div className="col">
                                        <p className="portexprole s3">{exp.role}</p>
                                        <p className="portexpco s4">{exp.company}</p>
                                    </div>
                                    <Label text={exp.date} />
                                </div>
                                {i < experience.length - 1 && <div className="portexpdiv" />}
                            </div>
                        ))}
                    </div>
                </div>

            </div>

            <div className="porthelp">
                <img src={icoHelp} alt="help" />
            </div>
        </div>
    );
}

export default Portfolio;
