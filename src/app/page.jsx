"use client"
import Link from "next/link";



import styles from "./page.module.css"

// app/page.jsx


export default function HildaPage() {


  return (
    <main className={styles.appContainer}>
   
      <Link href="/ghilda" className={styles.message}>
         <button>Authur Says</button>
        </Link>

        <h1>Not 1000 times though😔😂</h1>
    </main>
  );
}