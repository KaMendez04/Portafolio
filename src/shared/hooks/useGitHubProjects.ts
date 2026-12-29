import { useEffect, useState } from "react"

export type GithubProject = {
  id: number
  repoName: string
  githubUrl: string
  language: string | null
}

const repoNames = [
  "Admin_CamaraGanaderosHojancha",
  "CamaraGanaderosHojancha_Front",
  "Artesan-as-Guapinol",
  "Progra4ProyectoFrontend",
  "StroopGame-Frontend",
  "FollowTheCoin",
]

export function useGithubProjects() {
  const [projects, setProjects] = useState<GithubProject[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchRepos = async () => {
      try {
        const repos = await Promise.all(
          repoNames.map(async (repoName) => {
            const res = await fetch(`https://api.github.com/repos/KaMendez04/${repoName}`)

            if (!res.ok) {
              throw new Error(`Repo ${repoName} not found`)
            }

            const repo = await res.json()

            return {
              id: repo.id,
              repoName: repo.name,
              githubUrl: repo.html_url,
              language: repo.language,
            }
          })
        )

        setProjects(repos)
      } catch (error) {
        console.error("Error fetching repos:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchRepos()
  }, [])

  return { projects, loading }
}