import React from 'react';
import type { Comment } from '../types';
import StarRating from './StarRating';

interface CommentCardProps {
  comment: Comment;
}

const CommentCard: React.FC<CommentCardProps> = ({ comment }) => {
  const formatDate = (date: Date) => {
    if (!(date instanceof Date) || isNaN(date.getTime())) {
        return 'Fecha inválida';
    }
    return date.toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="flex items-start space-x-4 p-5 bg-white rounded-xl shadow-md">
      <img 
        src={comment.userAvatar || `https://ui-avatars.com/api/?name=${comment.userName}&background=fce7f3&color=db2777`} 
        alt={comment.userName || 'Avatar de usuario'} 
        className="w-14 h-14 rounded-full object-cover"
      />
      <div className="flex-1">
        <div className="flex items-center justify-between">
            <div>
                 <h4 className="text-lg font-bold text-gray-900">{comment.userName}</h4>
                 <StarRating rating={comment.rating} />
            </div>
            <span className="text-xs text-gray-500">{formatDate(comment.createdAt)}</span>
        </div>
        <p className="mt-2 text-gray-700 leading-relaxed">
          {comment.text}
        </p>
      </div>
    </div>
  );
};

export default CommentCard;