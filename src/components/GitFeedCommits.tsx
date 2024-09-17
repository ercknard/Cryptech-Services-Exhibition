import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import CtCustomBoxGIt from "@/ctlayouts/CtCustomBoxGit";
import Image from "next/image";

interface GitHubCommit {
  sha: string;
  commit: {
    author: {
      name: string;
      date: string;
    };
    message: string;
  };
  committer: {
    login: string;
    avatar_url: string;
  };
  html_url: string;
}

interface GitHubRepo {
  name: string;
}

const GitFeedCommits: React.FC = () => {
  const [commits, setCommits] = useState<GitHubCommit[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const owner = process.env.GITHUB_USER_NAME || "Cryptech-Services";
  const API_URL = process.env.GITHUB_API || "https://api.github.com";

  useEffect(() => {
    const fetchReposAndCommits = async () => {
      try {
        const reposResponse = await axios.get(`${API_URL}/orgs/${owner}/repos`);
        const repos: GitHubRepo[] = reposResponse.data;

        // Ensure repos is an array
        if (!Array.isArray(repos)) {
          throw new Error("Unexpected data format: repos is not an array");
        }

        const commitsPromises = repos.map((repo) =>
          axios.get(
            `${API_URL}/repos/${owner}/${repo.name}/commits?per_page=5&page=${page}`
          )
        );
        const commitsResponses = await Promise.all(commitsPromises);

        // Log each response
        commitsResponses.forEach((response) => {
          console.log("Commits response data:", response.data);
          if (!Array.isArray(response.data)) {
            throw new Error(
              "Unexpected data format: response.data is not an array"
            );
          }
        });

        // Flatten and filter commits
        const allCommits = commitsResponses.flatMap(
          (response) => response.data
        );

        // Check if allCommits is an array
        if (!Array.isArray(allCommits)) {
          throw new Error("Unexpected data format: allCommits is not an array");
        }

        const itemsPerPage = 5;
        const totalCommitsCount = allCommits.length;
        const calculatedTotalPages = Math.ceil(
          totalCommitsCount / itemsPerPage
        );
        setTotalPages(calculatedTotalPages);

        // Paginate commits
        const paginatedCommits = allCommits.slice(
          (page - 1) * itemsPerPage,
          page * itemsPerPage
        );
        setCommits(paginatedCommits);
      } catch (error) {
        console.error("Error fetching GitHub commits:");
      }
    };

    fetchReposAndCommits();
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

  const truncateWithEllipsis = (text: string, maxLength: number) => {
    if (text.length > maxLength) {
      return `${text.slice(0, maxLength)}...`;
    }
    return text;
  };

  return (
    <div>
      <ul className="relative flex flex-col gap-4">
        {commits.map((commit) => (
          <li className="relative !min-w-[20%] rounded-lg" key={commit.sha}>
            <Link href={commit.html_url} target="_blank">
              <CtCustomBoxGIt>
                <div className="absolute right-4 top-4 mb-4">
                  <Image
                    alt="Avatar"
                    src={commit.committer.avatar_url}
                    width={50}
                    height={50}
                  />
                </div>
                <div className="mb-2">
                  <span className="font-semibold text-lg">SHA:</span>
                  <span> {truncateWithEllipsis(commit.sha, 10)}</span>{" "}
                </div>
                <div>
                  <span className="font-medium">Author: </span>
                  <span>{commit.commit.author.name}</span>
                </div>
                <div>
                  <span className="font-medium">Message: </span>
                  <span>{commit.commit.message}</span>
                </div>
                <div>
                  <span className="font-medium">Date: </span>
                  <span>
                    {new Date(commit.commit.author.date).toLocaleString()}
                  </span>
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

export default GitFeedCommits;
