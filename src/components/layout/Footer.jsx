import { FaGithub, FaInstagram } from 'react-icons/fa'
import { profile } from '../../data/profile'

const link = 'flex min-h-11 items-center gap-2 rounded-full px-3 transition-colors hover:text-[#16a34a] dark:hover:text-[#4ade80]'

export default function Footer() {
  return (
    <footer className="section-container mt-16 pb-[max(1rem,env(safe-area-inset-bottom))] font-montserrat text-[#14532d] sm:mt-20 dark:text-[#bbf7d0]">
      <div className="flex flex-col items-center text-center">
        <img src="/assets/brand/logoMR.webp" alt="MakitReal Devs" className="mb-3 h-14 w-auto sm:h-16" />

        <a href={`mailto:${profile.email}`} className={`${link} max-w-full text-sm hover:underline sm:text-base`}>
          <img src="/assets/icons/mail_icon.png" alt="" className="w-5 shrink-0 dark:hidden" />
          <img src="/assets/icons/mail_icon_dark.png" alt="" className="hidden w-5 shrink-0 dark:block" />
          <span className="min-w-0 text-left [overflow-wrap:anywhere]">
            {profile.email.split('@')[0]}@<wbr />{profile.email.split('@')[1]}
          </span>
        </a>

        <div className="mt-1 flex items-center justify-center gap-2">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={link}>
            <FaGithub className="h-6 w-6" />
            <span className="text-sm">{profile.githubUser}</span>
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de MakitReal Devs"
            className={`${link} w-11 justify-center px-0`}
          >
            <FaInstagram className="h-6 w-6" />
          </a>
        </div>
      </div>

      <div className="mt-10 border-t border-gray-400 py-4 text-center text-sm">
        <p>
          © {new Date().getFullYear()} {profile.name} ·{' '}
          <a href={profile.studio.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
            {profile.studio.name}
          </a>
          . Todos los derechos reservados.
        </p>
      </div>
    </footer>
  )
}
