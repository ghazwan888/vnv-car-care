import { motion } from 'framer-motion';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

const Privacy = () => {
  const { lang } = useLanguage();

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="mx-auto max-w-3xl px-4 pb-24 pt-28">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 text-center text-3xl font-bold uppercase tracking-wider"
        >
          <span className="metallic-text">
            {lang === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
          </span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-card rounded-xl p-8 space-y-6 text-sm leading-relaxed text-muted-foreground"
        >
          {lang === 'ar' ? (
            <>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">جمع المعلومات</h2>
                <p>نقوم بجمع المعلومات الشخصية التي تقدمها لنا عند حجز موعد، مثل الاسم ورقم الهاتف وموديل السيارة. نستخدم هذه المعلومات فقط لتقديم خدماتنا وتأكيد مواعيدك.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">استخدام المعلومات</h2>
                <p>نستخدم معلوماتك لمعالجة الحجوزات والتواصل معك بشأن مواعيدك وتحسين خدماتنا. لن نشارك معلوماتك مع أطراف ثالثة دون موافقتك.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">ملفات تعريف الارتباط</h2>
                <p>نستخدم ملفات تعريف الارتباط لتخزين تفضيلاتك مثل اللغة المختارة. يمكنك رفض ملفات تعريف الارتباط من خلال إعدادات المتصفح.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">حماية البيانات</h2>
                <p>نتخذ إجراءات أمنية مناسبة لحماية معلوماتك الشخصية من الوصول غير المصرح به أو التعديل أو الكشف.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">تواصل معنا</h2>
                <p>لأي استفسارات حول سياسة الخصوصية، يرجى التواصل معنا عبر الهاتف: 07773235005</p>
              </section>
            </>
          ) : (
            <>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Information Collection</h2>
                <p>We collect personal information you provide when booking an appointment, such as your name, phone number, and car model. We use this information solely to deliver our services and confirm your appointments.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Use of Information</h2>
                <p>Your information is used to process bookings, communicate with you about appointments, and improve our services. We will not share your information with third parties without your consent.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Cookies</h2>
                <p>We use cookies to store your preferences such as your selected language. You can reject cookies through your browser settings.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Data Protection</h2>
                <p>We take appropriate security measures to protect your personal information from unauthorized access, modification, or disclosure.</p>
              </section>
              <section>
                <h2 className="mb-2 text-lg font-semibold text-foreground">Contact Us</h2>
                <p>For any questions about our privacy policy, please contact us at: 07773235005</p>
              </section>
            </>
          )}
        </motion.div>
      </div>
      <Footer />
    </div>
  );
};

export default Privacy;
