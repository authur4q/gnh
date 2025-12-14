"use client"



import styles from "./h.module.css"

// app/page.jsx


export default function HildaPage() {
  // Define how many times the message should repeat
  const repetitionCount = 500; 
  // Create an array of messages
  const messages = Array(repetitionCount).fill('Good night Hilda 🌙 ❤💓💞❣💖');

  return (
    <main className={styles.appContainer}>
   
      {messages.map((message, index) => (
        <span key={index} className={styles.message}>
          {message}
        </span>
      ))}
    </main>
  );
}