import React, { createContext, useContext, useState, useEffect } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

export type Comment = {
  id: string;
  postId: string;
  author: string;
  text: string;
};

export type Question = {
  id: string;
  name: string;
  nim: string;
  major: string;
  type: 'question' | 'discussion';
  content: string;
};

type ForumContextType = {
  posts: Question[];
  comments: Comment[];
  addPost: (post: Question) => void;
  addComment: (comment: Comment) => void;
};

const ForumContext = createContext<ForumContextType>({
  posts: [],
  comments: [],
  addPost: () => {},
  addComment: () => {},
});

export const ForumProvider = ({ children }: { children: React.ReactNode }) => {
  const [posts, setPosts] = useState<Question[]>([]);
  const [comments, setComments] = useState<Comment[]>([]);

  // 🔹 Load data dari AsyncStorage saat pertama kali app dibuka
  useEffect(() => {
    const loadData = async () => {
      try {
        const savedPosts = await AsyncStorage.getItem('posts');
        const savedComments = await AsyncStorage.getItem('comments');

        if (savedPosts) setPosts(JSON.parse(savedPosts));
        if (savedComments) setComments(JSON.parse(savedComments));
      } catch (error) {
        console.log('❌ Error loading data:', error);
      }
    };

    loadData();
  }, []);

  // 🔹 Simpan data ke AsyncStorage setiap kali posts berubah
  useEffect(() => {
    AsyncStorage.setItem('posts', JSON.stringify(posts)).catch((err) =>
      console.log('❌ Error saving posts:', err)
    );
  }, [posts]);

  // 🔹 Simpan data ke AsyncStorage setiap kali comments berubah
  useEffect(() => {
    AsyncStorage.setItem('comments', JSON.stringify(comments)).catch((err) =>
      console.log('❌ Error saving comments:', err)
    );
  }, [comments]);

  const addPost = (post: Question) => {
    setPosts((prev) => [post, ...prev]);
  };

  const addComment = (comment: Comment) => {
    setComments((prev) => [comment, ...prev]);
  };

  return (
    <ForumContext.Provider value={{ posts, comments, addPost, addComment }}>
      {children}
    </ForumContext.Provider>
  );
};

export const useForum = () => useContext(ForumContext);
