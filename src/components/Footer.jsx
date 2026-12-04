import { profile } from '../data.js'

export default function Footer() {
  return (
    <footer className="footer">
      <span>{profile.name}</span>
      <a href={profile.github} target="_blank" rel="noreferrer">
        GitHub
      </a>
      <span>© {new Date().getFullYear()}</span>
    </footer>
  )
}
