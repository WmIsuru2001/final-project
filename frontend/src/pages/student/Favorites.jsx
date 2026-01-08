import Layout from '../../components/Layout';

const StudentFavorites = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Favorite Rooms</h1>
        <div className="card">
          <p className="text-gray-600">Your favorite rooms will appear here.</p>
        </div>
      </div>
    </Layout>
  );
};

export default StudentFavorites;
