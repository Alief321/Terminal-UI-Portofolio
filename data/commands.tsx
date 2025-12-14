import { ReactNode } from 'react';

export const commands: Record<string, ReactNode> = {
  whoami: (
    <div>
      <span className="text-cyan-400">Name:</span> Alief Zulvan
      <br />
      <span className="text-cyan-400">Role:</span> Full Stack Developer
      <br />
      <span className="text-cyan-400">Location:</span> Indonesia
    </div>
  ),
  skills: (
    <div className="space-y-1">
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Frontend:</p>
        <p className="">HTML, CSS, Javascript, TypeScript, React.js, Next.js, Tailwind CSS, Kotlin, ShadcnUI, Vite, Vue.js, DaisyUI</p>
      </div>
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Backend:</p>
        <p className="">Node.js, Express.js, PHP, Laravel, SpringBoot, Java, Python</p>
      </div>
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Data Science:</p>
        <p className="">Python, R</p>
      </div>
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Database & ORM:</p>
        <p className="">PostgreSQL, MySQL, SQlite, MongoDB, Prisma ORM, Drizzle ORM, Eloquent ORM</p>
      </div>
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Design:</p>
        <p className="">Figma, Adobe Photoshop</p>
      </div>
      <div className="flex gap-x-2">
        <p className="text-yellow-400">Tools:</p>
        <p className="">Git, Docker, VS Code. Redis, Postman, Nginx, DBeaver</p>
      </div>
    </div>
  ),
  projects: (
    <div className="space-y-2">
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">CMS Politeknik Statistika STIS</span>
        <div className="ml-4 text-gray-300">Content Management System for Politeknik Statistika STIS built with Payload CMS & Next.js</div>
      </div>
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">Descan App</span>
        <div className="ml-4 text-gray-300">
          Full-stack application with Next.js & Prisma ORM to manage survey for <span className="text-yellow-400">Desa Cantik Program</span>
        </div>
      </div>
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">Web Monitoring PKL 63</span>
        <div className="ml-4 text-gray-300">Web for monitoring progress of collected data during PKL 63 using Express.js, Next.js, Prisma ORM, and TailwindCSS</div>
      </div>
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">BEM Politeknik Statistika STIS</span>
        <div className="ml-4 text-gray-300">Styling and update data for BEM Politeknik Statistika STIS website using CodeIgniter & Bootstrap</div>
      </div>
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">PKKMB 65 Politeknik Statistika STIS</span>
        <div className="ml-4 text-gray-300">Design & front-end development for PKKMB 65 Politeknik Statistika STIS website using Laravel and TailwindCSS</div>
      </div>
      <div>
        <span className="text-green-300">→</span> <span className="text-green-400 font-bold">Web Angkatan 63</span>
        <div className="ml-4 text-gray-300">Design & front-end development for Web Angkatan 63 website using Laravel & TailwindCSS</div>
      </div>
    </div>
  ),
  contact: (
    <div className="space-y-1">
      <div>
        <span className="text-cyan-400">Email:</span>{' '}
        <a href="mailto:alieftazulvan@gmail.com" className="text-blue-400 hover:underline">
          alieftazulvan@gmail.com
        </a>
      </div>
      <div>
        <span className="text-cyan-400">GitHub:</span>{' '}
        <a href="https://github.com/Alief321" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
          github.com/Alief321
        </a>
      </div>
      <div>
        <span className="text-cyan-400">LinkedIn:</span>{' '}
        <a href="https://www.linkedin.com/in/aliefta-zulvansyah-bahyperdana-35788b272/" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
          linkedin.com/in/aliefta-zulvansyah-bahyperdana
        </a>
      </div>
      <div>
        <span className="text-cyan-400">CV:</span>{' '}
        <a href="/CV_Aliefta Zulvansyah Bahyperdana.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline">
          alieftazulvan-cv.pdf
        </a>
      </div>
    </div>
  ),
  help: (
    <div className="space-y-1 w-full">
      <div className="text-yellow-300 font-bold">Available Commands:</div>
      <div className="flex">
        <span className="text-green-400 inline-block">whoami</span> - Display personal information
      </div>
      <div className="flex">
        <span className="text-green-400 inline-block">skills</span> - Show technical skills
      </div>
      <div className="flex">
        <span className="text-green-400 inline-block">projects</span> - List portfolio projects
      </div>
      <div className="flex">
        <span className="text-green-400 inline-block">contact</span> - Get contact information
      </div>
      <div className="flex">
        <span className="text-green-400 inline-block">clear</span> - Clear terminal history
      </div>
      <div className="flex">
        <span className="text-green-400 inline-block">help</span> - Show this help message
      </div>
    </div>
  ),
};
