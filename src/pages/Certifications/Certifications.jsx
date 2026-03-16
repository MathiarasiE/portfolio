import React from "react";
import { Award, CheckCircle } from "lucide-react";
import { motion } from "framer-motion";

const CertificationsSection = () => {
  const certifications = [
    {
      title: "AWS Cloud Practitioner Essentials",
      issuer: "AWS",
      icon: "☁️",
      color: "from-orange-500 to-yellow-500",
    },
    {
      title: "Introduction to Cybersecurity",
      issuer: "Cisco Networking Academy",
      icon: "🔒",
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Oracle Cloud Infrastructure Foundations Associate Certification",
      issuer: "Oracle University",
      icon: "🎓",
      color: "from-red-500 to-orange-500",
    },
  ];

  return (
    <section className="min-h-screen relative overflow-hidden py-20 bg-[#04081A]">
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-grid-white/[0.05] bg-[length:50px_50px]" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#04081A] via-transparent to-[#04081A]" />
      </div>

      <div className="max-w-6xl mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-teal-400 to-blue-500 bg-clip-text text-transparent mb-6">
            Certifications
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-lg">
            Professional certifications demonstrating expertise in cloud computing and cybersecurity.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="group relative"
            >
              <div className="relative border border-blue-400/20 rounded-xl p-6 bg-gray-900/50 backdrop-blur-sm hover:border-teal-500 transition-all duration-300 hover:scale-105">
                <div className="flex items-start gap-4 mb-4">
                  <div className={`text-4xl bg-gradient-to-r ${cert.color} p-3 rounded-lg`}>
                    {cert.icon}
                  </div>
                  <Award className="w-6 h-6 text-teal-500 ml-auto" />
                </div>

                <h3 className="text-xl font-bold text-white mb-2">
                  {cert.title}
                </h3>
                <p className="text-gray-400 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-green-500" />
                  {cert.issuer}
                </p>

                <div className="absolute inset-0 bg-gradient-to-r from-teal-500/10 to-blue-500/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CertificationsSection;
