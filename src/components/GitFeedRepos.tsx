import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import CtCustomBoxGIt from "@/ctlayouts/CtCustomBoxGit";

interface GitHubRepo {
  name: string;
  html_url: string;
  description: string;
  language: string;
}

const GitFeedRepos: React.FC = () => {
  const [repos, setRepos] = useState<GitHubRepo[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const owner = process.env.GITHUB_USER_NAME || "Cryptech-Services";
  const API_URL = process.env.GITHUB_API || "https://api.github.com";
  const GITHUB_ACCESS_TOKEN = process.env.GITHUB_ACCESS_TOKEN || "";

  useEffect(() => {
    const fetchRepos = async () => {
      setLoading(true);
      setError(null);

      try {
        const reposResponse = await axios.get(
          `${API_URL}/orgs/${owner}/repos?per_page=5&page=${page}`,
          {
            headers: {
              Authorization: `token ${GITHUB_ACCESS_TOKEN}`,
            },
          }
        );

        const repos: GitHubRepo[] = reposResponse.data;
        setRepos(repos);

        // GitHub API doesn’t provide total count in response headers for pagination
        const totalReposCount =
          reposResponse.headers["x-total-count"] || repos.length;
        const calculatedTotalPages = Math.ceil(Number(totalReposCount) / 5);
        setTotalPages(calculatedTotalPages);
      } catch (error: any) {
        console.error(
          "Error fetching GitHub repositories:",
          error.response ? error.response.data : error.message
        );
        setError(
          "Failed to load repositories. Please check the console for more details."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRepos();
  }, [page]);

  const handleNextPage = () => {
    if (page < totalPages) {
      setPage(page + 1);
    }
  };

  const handlePrevPage = () => {
    if (page > 1) {
      setPage(page - 1);
    }
  };

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      <ul className="relative flex flex-col gap-4">
        {repos.map((repo) => (
          <li className="relative !min-w-[20%] rounded-lg" key={repo.name}>
            <Link href={repo.html_url} target="_blank">
              <CtCustomBoxGIt>
                <div>
                  <span className="font-semibold text-xl">Repository:</span>
                  <span> {repo.name}</span>
                </div>
                <div>
                  <span className="font-semibold text-xl">Description: </span>
                  <span>{repo.description || "No description"}</span>
                </div>
                <div>
                  <span className="font-semibold text-xl">Language: </span>
                  <span>{repo.language || "Unknown"}</span>
                </div>
              </CtCustomBoxGIt>
            </Link>
          </li>
        ))}
      </ul>
      <div className="pt-4 z-10">
        <button onClick={handlePrevPage} disabled={page === 1}>
          Previous
        </button>
        <span>&nbsp; | &nbsp; {`page ${page}`} &nbsp; | &nbsp;</span>
        <button onClick={handleNextPage} disabled={page === totalPages}>
          Next
        </button>
      </div>
    </div>
  );
};

export default GitFeedRepos;
