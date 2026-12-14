import { FaGithub, FaInstagram } from 'react-icons/fa'
import { profile } from '../../data/profile'

export default function Footer() {
  return (
    <footer className="mt-20 font-montserrat text-[#14532d] dark:text-[#bbf7d0]">
      <div className="text-center">
        <img src="/assets/brand/logoMR.png" alt="MakitReal Devs" className="mx-auto mb-1 w-20" />

        <div className="mx-auto mb-4 flex w-max items-center gap-2">
          <img src="/assets/icons/mail_icon.png" alt="" className="w-5 dark:hidden" />
          <img src="/assets/icons/mail_icon_dark.png" alt="" className="hidden w-5 dark:block" />
          <a href={`mailto:${profile.email}`} className="hover:underline">
            {profile.email}
          </a>
        </div>

        <div className="flex items-center justify-center gap-6">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="flex items-center gap-2 transition-colors hover:text-[#16a34a] dark:hover:text-[#4ade80]"
          >
            <FaGithub className="h-6 w-6" />
            <span className="text-sm">{profile.githubUser}</span>
          </a>
          <a
            href={profile.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram de MakitReal Devs"
            className="transition-colors hover:text-[#16a34a] dark:hover:text-[#4ade80]"
          >
            <FaInstagram className="h-6 w-6" />
          </a>
        </div>
      </div>

      <div className="mx-[10%] mt-12 border-t border-gray-400 py-3 text-center text-sm">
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
