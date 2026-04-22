import { useEffect, useState } from "react"
import { projectMeta, type PortfolioProject } from "../data/projects"

export function useGithubProjects() { //
  const [projects, setProjects] = useState<PortfolioProject[]>([])
  const [loading, setLoading] = useState(true)

  const repoNames = [
    "Admin_CamaraGanaderosHojancha",
    "CamaraGanaderosHojancha_Front",
    "Artesan-as-Guapinol",
    "Progra4ProyectoFrontend",
    "StroopGame-Frontend",
    "FollowTheCoin",
  ]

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
            const meta = projectMeta[repoName]

            return {
              id: repo.id,
              repoName: repo.name,
              githubUrl: repo.html_url,
              language: repo.language,
              title: meta?.title ?? repo.name,
              descriptionEs: meta?.descriptionEs ?? "Descripción próximamente.",
              descriptionEn: meta?.descriptionEn ?? "Description coming soon.",
              tech: meta?.tech ?? [],
              image: meta?.image ?? "",
              demoUrl: meta?.demoUrl,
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