import React, { useState } from 'react';
import NavDes from '../Components/navdes';
import './messages.css';

const avatarContact = 'https://www.figma.com/api/mcp/asset/8aa6c01a-a4f5-4939-90e1-5a36f4865034';
const avatarMe      = 'https://www.figma.com/api/mcp/asset/8463e6ce-bf49-4bf5-bacd-ee7e9bea4f44';
const icoBack       = 'https://www.figma.com/api/mcp/asset/84a75513-f2e9-4ca2-b78d-4519b648afa7';
const icoSearch     = 'https://www.figma.com/api/mcp/asset/cd86f834-4906-4aea-ba27-08d63b62813a';
const icoMoney      = 'https://www.figma.com/api/mcp/asset/2f76eee8-7da0-40ec-926b-2c234405d7cd';
const icoBlock      = 'https://www.figma.com/api/mcp/asset/f449739c-c221-4bde-be62-8ed22b928e2f';
const icoAttach     = 'https://www.figma.com/api/mcp/asset/3fda47eb-625d-475d-bea0-29310066b443';
const icoAdd        = 'https://www.figma.com/api/mcp/asset/8d566313-59a5-4db6-ba3b-cd9cd5d7f67a';
const icoEmoji      = 'https://www.figma.com/api/mcp/asset/ab672df9-ab8b-4db4-bda3-35d36aa07ca0';
const icoAudio      = 'https://www.figma.com/api/mcp/asset/85b3c2bf-30e3-4344-82f5-b48d4e9fe3fb';
const icoCheckGreen = 'https://www.figma.com/api/mcp/asset/85c133ea-c701-4320-9454-9909245e5fc8';
const icoCheckGrey  = 'https://www.figma.com/api/mcp/asset/8a739e25-6859-4bcd-b976-76aa0625c8d1';
const icoLine       = 'https://www.figma.com/api/mcp/asset/f4aec2e4-a0f5-429f-97d5-036d6c5aba59';
const icoDot        = 'https://www.figma.com/api/mcp/asset/efd69b3f-e6c2-4da0-b799-6e17016ce4b4';
const icoUrg        = 'https://www.figma.com/api/mcp/asset/42c35c1c-a295-4fa2-b635-75676f2739d3';

const contacts = [
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
    { name: 'Donald T.', phone: '(+1)557 5441 517', last: 'You: Yes we can do that!☺️☺️', time: '5:09 am' },
];

const msgs = [
    { from: 'donald', text: 'Hi Karim, your proposal stood out immediately — especially your approach to user research before jumping into wireframes. That\'s exactly the mindset we need for this project.' },
    { from: 'karim',  text: 'Hi Donald, really appreciate that. I always find the research phase saves a lot of back and forth later. I\'ve gone through the brief thoroughly and I have a good picture of what we\'re building. I\'ll send over a short discovery questionnaire today — just 5 questions to make sure I fully understand your users before I touch a single frame.' },
    { from: 'donald', text: 'Hi Karim, your proposal stood out immediately' },
    { from: 'karim',  text: 'Hi Donald, really appreciate that. I always find the research phase saves a lot of back and forth later👋👋' },
    { from: 'donald', text: 'Hi Karim, your proposal stood out immediately' },
    { from: 'donald', text: 'Hi Karim, your proposal stood out immediately — especially your approach to user research before jumping into wireframes. That\'s exactly the mindset we need for this project.' },
    { from: 'karim',  text: 'Hi Donald, really appreciate that. I always find the research phase saves a lot of back and forth later. I\'ve gone through the brief thoroughly and I have a good picture of what we\'re building. I\'ll send over a short discovery questionnaire today — just 5 questions to make sure I fully understand your users before I touch a single frame.' },
    { from: 'donald', text: 'Hi Karim, your proposal stood out immediately' },
    { from: 'karim',  text: 'Hi Donald, really appreciate that. I always find the research phase saves a lot of back and forth later👋👋' },
];

const Messages = () => {
    const [activeTab, setActiveTab] = useState('Open Chat');
    const [input, setInput] = useState('');

    const tabs = ['Open Chat', 'Done', 'Requests'];

    return (
        <div className="msgwrap">
            <NavDes avatar={avatarMe} urgentIcon={icoUrg} />

            <div className="msgbody row">

                <div className="msgleft col">
                    <div className="msgback row">
                        <img src={icoBack} alt="" className="msgbackico" />
                        <p className="s3">Go Back</p>
                    </div>

                    <div className="msgtabs row">
                        {tabs.map(tab => (
                            <div
                                key={tab}
                                className={`msgtab row ${activeTab === tab ? 'msgtabact' : ''}`}
                                onClick={() => setActiveTab(tab)}
                            >
                                {activeTab === tab && <img src={icoDot} alt="" className="msgtabdot" />}
                                <p>{tab}</p>
                                {tab === 'Requests' && <p className="msgreqnum">({3})</p>}
                            </div>
                        ))}
                    </div>

                    <div className="msgsearch row">
                        <img src={icoSearch} alt="" className="msgsearchico" />
                        <p className="s3">Search or start a new chat</p>
                    </div>

                    <div className="msglist col">
                        {contacts.map((c, i) => (
                            <div key={i} className="msgcontact row">
                                <img src={avatarContact} alt={c.name} className="msgcontactavt" />
                                <div className="msgcontactinfo col">
                                    <p className="msgphone">{c.phone}</p>
                                    <p className="msgname s2">{c.name}</p>
                                    <p className="msglast">{c.last}</p>
                                </div>
                                <p className="msgtime">{c.time}</p>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="msgright col">
                    <div className="msgchatheader row">
                        <div className="row" style={{ gap: 20, alignItems: 'center' }}>
                            <img src={avatarContact} alt="Donald" className="msgchatavt" />
                            <div className="col">
                                <p className="msgchatphone">$(+1)557 5441 517</p>
                                <h3 className="msgchatname s2">Donald T.</h3>
                                <p className="msgchatrole">CEO ART ACADEMY EG</p>
                            </div>
                        </div>
                        <div className="row" style={{ gap: 16 }}>
                            <img src={icoMoney} alt="payment" className="msgheadico" />
                            <img src={icoBlock} alt="block"   className="msgheadico" />
                        </div>
                    </div>

                    <div className="msgchat col">
                        {msgs.map((m, i) => (
                            <div key={i} className={`msgbubble ${m.from === 'donald' ? 'msgbubbleclient' : 'msgbubblesent'}`}>
                                <p>{m.text}</p>
                            </div>
                        ))}
                    </div>

                    <div className="msginput col">
                        <p className="msginputtxt s3">Type something...</p>
                        <img src={icoLine} alt="" className="msginputline" />
                        <div className="msginputbtm row">
                            <div className="row" style={{ gap: 24 }}>
                                <img src={icoAttach} alt="" className="msginputico" />
                                <img src={icoAdd}    alt="" className="msginputico" />
                                <img src={icoEmoji}  alt="" className="msginputico" />
                            </div>
                            <img src={icoAudio} alt="" className="msginputico" />
                        </div>
                    </div>

                    <div className="msgmilestone col">
                        <div className="msgmilestonelbl">
                            <p className="s2">Milestones Payments</p>
                        </div>
                        <div className="msgmilestoneitem row">
                            <img src={icoCheckGreen} alt="" className="msgmilestoneico" />
                            <p className="s2" style={{ color: '#019e30' }}>200$ Received</p>
                        </div>
                        <div className="msgmilestoneitem row">
                            <img src={icoCheckGrey} alt="" className="msgmilestoneico" />
                            <p className="s2 dgrey">200$ Not Received</p>
                        </div>
                        <div className="msgmilestoneitem row">
                            <img src={icoCheckGrey} alt="" className="msgmilestoneico" />
                            <p className="s2 dgrey">200$ Not Received</p>
                        </div>
                    </div>
                </div>

            </div>
        </div>
    );
}

export default Messages;
