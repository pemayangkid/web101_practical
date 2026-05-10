"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { FaHeart, FaComment, FaShare, FaMusic, FaVolumeMute, FaVolumeUp } from "react-icons/fa";
import { useAuth } from "../../contexts/authContext";
import { likeVideo, unlikeVideo } from "../../services/videoService";
import toast from "react-hot-toast";

const VideoCard = ({ video }) => {
  // CRITICAL: Safety check must be the very first line
  if (!video || typeof video !== 'object') {
    return null;
  }

  const { isAuthenticated } = useAuth();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(video?.likeCount || 0);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);
  const [isMuted, setIsMuted] = useState(true);

  const getFullVideoUrl = (url) => {
    if (!url) return null;
    if (url.includes('supabase') || url.startsWith('http')) return url;
    const baseUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';
    const serverUrl = baseUrl.includes('/api') 
      ? baseUrl.substring(0, baseUrl.indexOf('/api')) 
      : baseUrl;
    return `${serverUrl}${url}`;
  };
  
  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play()
          .then(() => setIsPlaying(true))
          .catch((err) => console.error("Playback failed:", err));
      }
    }
  };

  const toggleMute = (e) => {
    e.stopPropagation();
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
    }
  };

  const handleLike = async () => {
    if (!isAuthenticated) {
      toast.error("Please log in to like videos");
      return;
    }
    try {
      if (isLiked) {
        await unlikeVideo(video.id);
        setIsLiked(false);
        setLikeCount((prev) => prev - 1);
      } else {
        await likeVideo(video.id);
        setIsLiked(true);
        setLikeCount((prev) => prev + 1);
      }
    } catch (error) {
      toast.error("Failed to update like");
    }
  };

  useEffect(() => {
    if (!videoRef.current) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          videoRef.current.play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          if (videoRef.current) {
            videoRef.current.pause();
            setIsPlaying(false);
          }
        }
      },
      { threshold: 0.6 }
    );
    observer.observe(videoRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mb-8 flex border-b border-gray-200 pb-8">
      <div className="mr-4">
        <Link href={`/profile/${video?.user?.id}`}>
          <div className="h-12 w-12 overflow-hidden rounded-full bg-gray-200">
            <img
              src={video?.user?.avatar || "https://via.placeholder.com/150"}
              alt={video?.user?.username}
              className="h-full w-full object-cover"
            />
          </div>
        </Link>
      </div>

      <div className="flex-1">
        <div className="mb-3">
          <Link href={`/profile/${video?.user?.id}`} className="font-semibold hover:underline">
            {video?.user?.username || "User"}
          </Link>
          <p className="mt-1">{video?.caption}</p>
        </div>

        <div className="flex">
          <div className="relative mr-4 h-[600px] w-[336px] overflow-hidden rounded-lg bg-black">
            {!videoError ? (
              <>
                <video
                  ref={videoRef}
                  onClick={togglePlay}
                  className="h-full w-full object-contain cursor-pointer"
                  loop
                  muted={isMuted} 
                  playsInline
                  autoPlay
                  onError={() => setVideoError(true)}
                >
                  <source src={getFullVideoUrl(video?.videoUrl)} type="video/mp4" />
                </video>
                <button onClick={toggleMute} className="absolute bottom-4 right-4 bg-black bg-opacity-50 rounded-full p-2 text-white">
                  {isMuted ? <FaVolumeMute /> : <FaVolumeUp />}
                </button>
              </>
            ) : (
              <div className="flex h-full w-full items-center justify-center text-white">Video unavailable</div>
            )}
          </div>

          <div className="flex flex-col items-center justify-end space-y-4">
            <button onClick={handleLike} className={isLiked ? "text-red-500" : ""}>
              <FaHeart size={24} />
              <span className="text-xs">{likeCount}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VideoCard;