import { motion } from 'framer-motion';

const AboutPage = () => {
  const teamMembers = [
    {
      id: 1,
      name: 'Alex Johnson',
      role: 'Lead Developer',
      bio: 'Full-stack developer with 8+ years experience in React and Node.js.',
      avatar: '👨💻',
    },
    {
      id: 2,
      name: 'Sarah Chen',
      role: 'UI/UX Designer',
      bio: 'Award-winning designer focused on creating beautiful, intuitive interfaces.',
      avatar: '👩🎨',
    },
    {
      id: 3,
      name: 'Mike Davis',
      role: 'DevOps Engineer',
      bio: 'Cloud infrastructure expert with specialization in Docker and Kubernetes.',
      avatar: '👨🔧',
    },
  ];

  const stats = [
    { id: 1, value: '100+', label: 'Projects Completed' },
    { id: 2, value: '98%', label: 'Client Satisfaction' },
    { id: 3, value: '24/7', label: 'Support Available' },
    { id: 4, value: '5+', label: 'Years Experience' },
  ];

  return (
    <div className="min-h-screen bg-white py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            About <span className="text-primary-600">Nexus</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are a passionate team dedicated to building exceptional digital experiences
          </p>
        </motion.div>

        {/* Our Story */}
        <section className="mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-6">Our Story</h2>
              <p className="text-gray-600 mb-4">
                Founded in 2023, Nexus was born from the vision to create a modern web platform that combines stunning design with powerful functionality. Our journey began with a small team of developers and designers who wanted to push the boundaries of what's possible in web development.
              </p>
              <p className="text-gray-600 mb-4">
                Today, we serve clients worldwide, helping them build digital experiences that engage users and drive business growth. Our platform is built on the latest technologies and follows industry best practices to ensure performance, security, and scalability.
              </p>
              <p className="text-gray-600">
                At Nexus, we believe that great software should be both beautiful and functional. That's why we focus on creating solutions that not only look amazing but also deliver exceptional performance and user experience.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.5 }}
              className="bg-primary-50 p-8 rounded-xl"
            >
              <div className="text-6xl text-primary-600 mb-4">🚀</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-4">Our Mission</h3>
              <p className="text-gray-600">
                To empower businesses and individuals with cutting-edge web technologies that enable them to create stunning digital experiences without compromising on performance or security.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Stats */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">By The Numbers</h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <motion.div
                key={stat.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * stat.id, duration: 0.5 }}
                className="text-center bg-gray-50 p-6 rounded-xl"
              >
                <div className="text-4xl font-bold text-primary-600 mb-2">{stat.value}</div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Team */}
        <section className="mb-20">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">Meet Our Team</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {teamMembers.map((member) => (
              <motion.div
                key={member.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * member.id, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className="bg-white p-6 rounded-xl shadow-sm hover:shadow-md transition-all"
              >
                <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4 text-4xl">
                  {member.avatar}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 text-center mb-1">{member.name}</h3>
                <p className="text-primary-600 text-center mb-4">{member.role}</p>
                <p className="text-gray-600 text-center text-sm">{member.bio}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Ready to get started?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              Join thousands of satisfied customers who are already using Nexus to power their digital experiences.
            </p>
            <button className="bg-primary-600 hover:bg-primary-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </motion.div>
        </section>
      </div>
    </div>
  );
};

export default AboutPage;