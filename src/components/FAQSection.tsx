import { motion } from 'framer-motion';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

const faqs = [
  {
    question: 'I am a beginner, can I participate ?',
    answer:
      'Yes. Beginners are welcome in Robomania. Just read the rules carefully and choose the event category that matches your skill level.',
  },
  {
    question: 'Can I participate in all of these events ?',
    answer:
      'Yes, you can register for multiple events if schedules do not clash and you satisfy each event rules.',
  },
  {
    question: 'Is robomania an offline or online event ?',
    answer: 'Robomania is an offline, on-campus event.',
  },
  {
    question: 'Can anyone outside PMEC participate in robomania?',
    answer: 'Yes. Participants from other colleges/institutions can also join Robomania.',
  },
  {
    question: 'What is the registration fee ?',
    answer: 'Registration fee details are provided in each event registration form and event information.',
  },
  {
    question: 'Where can I see Event details ?',
    answer: 'You can see event details on the Event page and by clicking “More Info” in each competition card.',
  },
  {
    question: 'I have more queries !',
    answer: 'No problem. Reach out through the official Robomania contact channels, and our team will help you.',
  },
];

const FAQSection = () => {
  return (
    <section id="faq" className="relative py-14 md:py-22 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-5xl font-western text-accent text-glow mb-4">FAQ</h2>
          <p className="text-muted-foreground">Quick answers before the showdown</p>
          <div className="rope-separator w-48 mx-auto mt-4" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="glass rounded-2xl border border-border/50 p-5 md:p-7"
        >
          <Accordion type="single" collapsible className="w-full">
            {faqs.map((item, index) => (
              <AccordionItem key={item.question} value={`faq-${index}`} className="border-border/50">
                <AccordionTrigger className="text-left text-foreground hover:no-underline">
                  {item.question}
                </AccordionTrigger>
                <AccordionContent className="text-card-foreground/85 leading-relaxed">
                  {item.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
