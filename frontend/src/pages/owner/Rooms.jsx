import Layout from '../../components/Layout';

const OwnerRooms = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">My Rooms</h1>
        <div className="card">
          <p className="text-gray-600">Your room listings will appear here.</p>
        </div>
      </div>
    </Layout>
  );
};

export default OwnerRooms;
