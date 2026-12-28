import React from 'react';
import { useState } from 'react'
const initialEmails = [
  {
    id: 1,
    sender: "john@example.com",
    subject: "Project Update",
    body: "The project is progressing well.",
    isRead: false
  },
  {
    id: 2,
    sender: "sarah@example.com",
    subject: "Meeting Reminder",
    body: "Our meeting is scheduled for tomorrow.",
    isRead: false
  },
  {
    id: 3,
    sender: "alex@example.com",
    subject: "React Interview",
    body: "Let's discuss your interview preparation.",
    isRead: true
  }
];
function App() {
  const [emailList, setEmailList] = useState(initialEmails);
  const [searchMail, setSearchMail] = useState("");
  const [selectedEmail, setSelectedEmail] = useState(null);
  const [showCompose, setShowCompose] = useState(false);
  const [sentEmails, setSentEmails] = useState([]);
  const [formFields, setFormFields] = useState({ email: "", subject: "", body: "" });

  const updatedEmailList = emailList.filter((prev) => prev.subject.toLowerCase().includes(searchMail.toLowerCase()) || prev.sender.toLowerCase().includes(searchMail.toLowerCase()))
  const selectedEmailData = emailList.find((email) => email.id === selectedEmail);
  const readEmailHandler = (id) => {
    setSelectedEmail(id);
    setEmailList((prev) => prev.map((email) => {

      if (email.id === id) {
        return { ...email, isRead: true }
      }
      return email;
    }))
  }
  const sendEmailHandler = (e) => {
    e.preventDefault();
    if (!formFields.email.trim() || !formFields.subject.trim() || !formFields.body.trim()) return;
    const newEmail = {
      id: crypto.randomUUID(), email: formFields.email.trim(), subject: formFields.subject.trim(), body: formFields.body.trim()
    }
    setFormFields({ email: "", subject: "", body: "" });
    setShowCompose(false);
    setSentEmails((prev) => [...prev, newEmail]
    )
  }
  return (
    <>
      <h1>Email Client App</h1>
      <input placeholder="Search an Email" value={searchMail} onChange={(e) => { return setSearchMail(e.target.value) }} />
      <button onClick={() => setShowCompose(!showCompose)}>Compose</button>
      <ul>
        {updatedEmailList.map((email) => <li key={email.id}><p>From:{email.sender}</p>
          <p style={{ fontWeight: email.isRead ? "400" : "600" }}
            onClick={() => readEmailHandler(email.id)}>
            {email.subject} -- {email.body}</p></li>)}
      </ul>
      {selectedEmailData && <div>
        <h2>Email Details</h2>
        <p>From: {selectedEmailData.sender}</p>
        <p>Subject: {selectedEmailData.subject}</p>
        <p>{selectedEmailData.body}</p>
      </div>}
      {showCompose && <form onSubmit={sendEmailHandler}>
        <input type="email" value={formFields.email} onChange={(e) => setFormFields((prev) => {
          return { ...prev, email: e.target.value }
        })} placeholder="Enter your email" required />
        <input type="text" value={formFields.subject} placeholder="Subject" onChange={(e) => setFormFields((prev) => {
          return { ...prev, subject: e.target.value }
        })} required />
        <textarea type="text" value={formFields.body} placeholder="Enter your Message" onChange={(e) => setFormFields((prev) => {
          return { ...prev, body: e.target.value }
        })} maxLength="250" />
        <button type="submit">Send</button>
      </form>}
      {sentEmails.length > 0 && <> <h2>Sent Emails</h2>
        <ul>
          {sentEmails.map((email) => <li key={email.id}>To: {email.email} | {email.subject}</li>)}
        </ul></>}

    </>
  )
}

export default App
