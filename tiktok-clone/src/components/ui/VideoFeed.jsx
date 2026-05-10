"use client";

import { useInfiniteQuery } from '@tanstack/react-query';
import { useEffect } from 'react';
import VideoCard from './VideoCard'; // Ensure this points to the file above
import { getVideos, getFollowingVideos } from '../../services/videoService';
import toast from 'react-hot-toast';
import useIntersectionObserver from '../../hooks/useIntersectionObserver';
import { useAuth } from '../../contexts/authContext';

const VideoFeed = ({ feedType = 'forYou' }) => {
  const { isAuthenticated } = useAuth();
  const [loadMoreRef, isLoadMoreVisible] = useIntersectionObserver();

  const queryKey = ['videos', feedType];
  const fetchFn = feedType === 'following' ? getFollowingVideos : getVideos;
  
  const {
    data,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    status,
  } = useInfiniteQuery({
    queryKey,
    queryFn: ({ pageParam }) => fetchFn({ cursor: pageParam }),
    initialPageParam: null,
    getNextPageParam: (lastPage) => lastPage?.pagination?.nextCursor,
    enabled: feedType !== 'following' || isAuthenticated,
  });

  useEffect(() => {
    if (isLoadMoreVisible && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [isLoadMoreVisible, hasNextPage, isFetchingNextPage, fetchNextPage]);

  if (status === 'pending' && !data) {
    return <div className="flex justify-center py-10"><div className="h-8 w-8 animate-spin rounded-full border-2 border-blue-500 border-t-transparent"></div></div>;
  }

  // CLEAN THE DATA: Remove any undefined or null videos
  const videos = data?.pages?.flatMap((page) => page.videos).filter(Boolean) || [];

  if (videos.length === 0) {
    return <div className="text-center py-10 text-gray-500">No videos found.</div>;
  }

  return (
    <div className="space-y-10">
      {videos.map((video, index) => (
        <VideoCard key={video.id || index} video={video} />
      ))}
      
      {isFetchingNextPage && <div className="flex justify-center py-5">Loading more...</div>}
      {hasNextPage && <div ref={loadMoreRef} className="h-10" />}
    </div>
  );
};

export default VideoFeed;