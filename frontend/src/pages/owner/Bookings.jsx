import Layout from '../../components/Layout';

const OwnerBookings = () => {
  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-6">Bookings</h1>
        <div className="card">
          <p className="text-gray-600">Booking requests will appear here.</p>
        </div>
      </div>
    </Layout>
  );
};

export default OwnerBookings;
