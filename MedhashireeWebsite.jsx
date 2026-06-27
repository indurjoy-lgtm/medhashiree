export default function MedhaSiriWebsite() {
  const courses = [
    { title: '৮ম শ্রেণি', desc: 'বেসিক থেকে শক্ত ভিত গড়ার সম্পূর্ণ কোর্স' },
    { title: '৯ম শ্রেণি', desc: 'বোর্ড ভিত্তিক নিয়মিত প্রস্তুতি' },
    { title: '১০ম শ্রেণি', desc: 'পরীক্ষা ও মডেল টেস্ট সহ পূর্ণ গাইডলাইন' },
    { title: 'SSC প্রস্তুতি', desc: 'শতভাগ রেজাল্ট লক্ষ্য করে বিশেষ ব্যাচ' },
  ];

  const features = [
    'অভিজ্ঞ শিক্ষক মন্ডলী',
    'সাপ্তাহিক পরীক্ষা',
    'অভিভাবক রিপোর্ট',
    'ডিজিটাল ক্লাসরুম',
    'বিশেষ সাজেশন',
    'অনলাইন সাপোর্ট',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-purple-100 to-pink-100 text-gray-800">
      <header className="bg-gradient-to-r from-blue-600 to-purple-600 text-white p-6 shadow-xl">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-3xl font-bold">মেধাসিঁড়ি কোচিং হোম</h1>
          <nav className="space-x-4">
            <button className="bg-white text-blue-600 px-4 py-2 rounded-2xl">হোম</button>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-2xl">কোর্স</button>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-2xl">শিক্ষক</button>
            <button className="bg-white text-blue-600 px-4 py-2 rounded-2xl">যোগাযোগ</button>
          </nav>
        </div>
      </header>

      <section className="text-center py-20 px-6">
        <h2 className="text-5xl font-bold text-purple-700 mb-6">সফলতার সিঁড়িতে প্রথম ধাপ</h2>
        <p className="text-xl max-w-3xl mx-auto mb-8">
          ৮ম, ৯ম, ১০ম এবং এসএসসি শিক্ষার্থীদের জন্য আধুনিক ও মানসম্মত কোচিং প্ল্যাটফর্ম
        </p>
        <div className="space-x-4">
          <button className="bg-purple-600 text-white px-6 py-3 rounded-2xl shadow-lg">ভর্তি তথ্য</button>
          <button className="bg-pink-500 text-white px-6 py-3 rounded-2xl shadow-lg">আরও জানুন</button>
        </div>
      </section>

      <section className="max-w-6xl mx-auto py-16 px-6">
        <h3 className="text-3xl font-bold text-center mb-10">আমাদের কোর্সসমূহ</h3>
        <div className="grid md:grid-cols-4 gap-6">
          {courses.map((course, index) => (
            <div key={index} className="bg-white rounded-3xl p-6 shadow-xl hover:scale-105 transition">
              <h4 className="text-2xl font-semibold text-blue-700 mb-3">{course.title}</h4>
              <p className="mb-4">{course.desc}</p>
              <button className="bg-blue-600 text-white px-4 py-2 rounded-xl">বিস্তারিত দেখুন</button>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-3xl font-bold text-center mb-10">কেন আমাদের বেছে নিবেন?</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {features.map((item, index) => (
              <div key={index} className="bg-gradient-to-r from-yellow-100 to-pink-100 p-6 rounded-3xl shadow-lg">
                <p className="text-lg font-medium">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-5xl mx-auto py-16 px-6 text-center">
        <h3 className="text-3xl font-bold mb-6">যোগাযোগ করুন</h3>
        <p className="mb-6">ফোন: ০১XXXXXXXXX | ইমেইল: info@medhasiri.com</p>
        <button className="bg-green-600 text-white px-8 py-3 rounded-2xl shadow-lg">এখনই যোগাযোগ করুন</button>
      </section>

      <footer className="bg-gray-900 text-white text-center p-6">
        <p>© 2026 মেধাসিঁড়ি কোচিং হোম | সর্বস্বত্ব সংরক্ষিত</p>
      </footer>
    </div>
  );
}
