import React, { useState, useEffect } from 'react';
import type { Comment } from '../types';
import SectionTitle from './SectionTitle';
import CommentCard from './CommentCard';

const mockComments: Comment[] = [
  {
    id: '1',
    userId: 'user1',
    userName: 'Ana Gómez',
    userAvatar: 'https://randomuser.me/api/portraits/women/65.jpg',
    text: '¡El pastel de chocolate es absolutamente divino! El mejor que he probado en mucho tiempo. Volveré sin duda.',
    rating: 5,
    createdAt: new Date('2024-05-15T10:00:00Z'),
  },
  {
    id: '2',
    userId: 'user2',
    userName: 'Carlos Ruiz',
    userAvatar: 'https://randomuser.me/api/portraits/men/32.jpg',
    text: 'Los macarons estaban deliciosos, muy auténticos. Un lugar muy acogedor y con un servicio excelente.',
    rating: 5,
    createdAt: new Date('2024-05-12T14:30:00Z'),
  },
  {
    id: '3',
    userId: 'user3',
    userName: 'Sofia Fernandez',
    userAvatar: 'https://randomuser.me/api/portraits/women/44.jpg',
    text: 'La tarta de frutas estaba fresca y muy bien presentada, aunque un poco dulce para mi gusto. Aun así, ¡muy buena!',
    rating: 4,
    createdAt: new Date('2024-05-10T18:45:00Z'),
  },
];


const CommentsSection: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    // Simular una carga de datos
    setTimeout(() => {
      setComments(mockComments);
      setLoading(false);
    }, 1000);
  }, []);

  return (
    <section id="comentarios" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-4xl mx-auto">
        <SectionTitle>Lo que dicen nuestros clientes</SectionTitle>

        <div className="mt-10 p-6 bg-pink-50 rounded-lg shadow-inner">
           <div className="text-center p-8 border-2 border-dashed border-pink-200 rounded-lg">
              <h3 className="text-xl font-semibold text-gray-800">¡Comparte tu opinión!</h3>
              <p className="mt-2 text-gray-600">La funcionalidad para dejar comentarios estará disponible muy pronto. ¡Gracias por tu paciencia!</p>
            </div>
        </div>

        <div className="mt-12 space-y-8">
          {loading && <p className="text-center text-gray-500">Cargando comentarios...</p>}
          {!loading && comments.length === 0 && (
             <p className="text-center text-gray-500 py-8">Aún no hay comentarios. ¡Sé el primero en dejar una reseña!</p>
          )}
          {comments.map(comment => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CommentsSection;