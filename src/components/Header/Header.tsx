import styles from './Header.module.css'

import Link from 'next/link'

export default function Header() {
  return (
    <header className={styles.header}>
      <h1>Production Line Balancer</h1>
      <nav>
        <ul>
          <li>
            <Link href='/'>Home</Link>
          </li>
          <li>
            <Link href='/summary'>Summary</Link>
          </li>
        </ul>
      </nav>
    </header>
  )
}