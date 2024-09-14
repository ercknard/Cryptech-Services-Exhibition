import React, { useState, useEffect } from "react";
import axios from "axios";
import Link from "next/link";
import CtCustomBoxGIt from "@/ctlayouts/CtCustomBoxGit";
import Image from "next/image";

interface GitHubEvent {
  id: string;
  type: string;
  actor: {
    avatar_url: string;
    login: string;
  };
  repo: {
    url: string;
    name: string;
  };
  payload: {
    ref: string;
    ref_type: string;
  };
  created_at: string;
}

const GitFeed: React.FC = () => {
  const [events, setEvents] = useState<GitHubEvent[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const owner = process.env.GITHUB_USER_NAME || "Cryptech-Services";
  const API_URL = process.env.GITHUB_API || "https://api.github.com";

  useEffect(() => {
    const fetchGitHubEvents = async () => {
      try {
        const response = await axios.get(
          `${API_URL}/orgs/${owner}/events?page=${page}&per_page=5`
        );
        setEvents(response.data);

        // GitHub API does not provide total count directly in the headers; total pages may need custom logic if paginated.
        const itemsPerPage = 5; // Adjust if necessary
        const totalEventsCount = response.data.length; // This is a simple approximation

        // Calculate total pages based on the desired items per page (5) and total count
        const calculatedTotalPages = Math.ceil(totalEventsCount / itemsPerPage);
        setTotalPages(calculatedTotalPages);
      } catch (error) {
        console.error("Error fetching GitHub events:", error);
      }
    };

    fetchGitHubEvents();
  }, [page]);

  const handleNextPage = () => {
    // Increment the page only when there is a next page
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
        {events.map((event) => (
          <li className="relative !min-w-[20%]" key={event.id}>
            <Link
              href={`https://github.com/${event.repo.name}`}
              target="_blank"
            >
              <CtCustomBoxGIt>
                <div className="absolute right-4 top-4 mb-4">
                  <Image
                    alt="Avatar"
                    src={event.actor.avatar_url}
                    width={50}
                    height={50}
                  />
                </div>
                <div>
                  <div className="mb-2">
                    <span className="font-semibold text-xl">Event ID:</span>
                    <span> {event.id}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Repo:</span>
                    <span> {event.repo.name}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Type: </span>
                    <span>{event.type}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Ref: </span>
                    <span>
                      {truncateWithEllipsis(event.payload.ref, 10) || "N/A"}
                    </span>
                  </div>
                  <div>
                    <span className="font-semibold">Created at: </span>
                    <span>{new Date(event.created_at).toLocaleString()}</span>
                  </div>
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

export default GitFeed;
