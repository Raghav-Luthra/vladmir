import FadeInSection from "@/components/FadeInSection";

const journalPubs = [
  'Arunprasath, T., & Rajakumar, G. "Deep Learning Approaches for Medical Image Segmentation: A Comprehensive Survey." IEEE Transactions on Medical Imaging, 42(3), 2023.',
  'Arunprasath, T., Vijayalakshmi, K. "Optimized Convolutional Neural Networks for Retinal Vessel Segmentation." Pattern Recognition Letters, 158, 2022.',
  'Arunprasath, T., Periyasamy, R. "Hybrid Machine Learning Framework for Early Detection of Diabetic Retinopathy." Artificial Intelligence in Medicine, 112, 2021.',
  'Arunprasath, T., et al. "Texture Feature Extraction Using Gray-Level Co-occurrence Matrix for Tumor Classification." Journal of Digital Imaging, 33(4), 2020.',
];

const confPapers = [
  'Arunprasath, T. "Attention-Based U-Net for Brain Tumor Segmentation." Proc. IEEE International Conference on Biomedical Engineering, 2023.',
  'Arunprasath, T., & Kumar, S. "Transfer Learning for Chest X-Ray Classification." Proc. ACM Conference on Health Informatics, 2022.',
  'Arunprasath, T. "Edge Computing Strategies for Real-Time Medical Diagnostics." Proc. International Conference on Computational Intelligence, 2021.',
];

const bookChapters = [
  'Arunprasath, T. "Machine Learning in Healthcare: Principles and Applications." In Advances in Computational Intelligence, Springer, 2022.',
  'Arunprasath, T., & Rajakumar, G. "Deep Learning for Medical Image Analysis." In Handbook of AI in Medicine, Elsevier, 2021.',
];

const PublicationsSection = () => (
  <section id="publications" className="py-16 md:py-20 bg-card">
    <div className="container">
      <FadeInSection>
        <h2 className="text-3xl font-bold mb-10 text-center">Selected Publications</h2>
      </FadeInSection>

      <div className="max-w-3xl mx-auto space-y-10">
        <FadeInSection delay={0.05}>
          <h3 className="text-xl font-bold font-heading mb-4">Journal Publications</h3>
          <ol className="list-decimal list-inside space-y-3">
            {journalPubs.map((p, i) => (
              <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
            ))}
          </ol>
        </FadeInSection>

        <FadeInSection delay={0.1}>
          <h3 className="text-xl font-bold font-heading mb-4">Conference Papers</h3>
          <ol className="list-decimal list-inside space-y-3">
            {confPapers.map((p, i) => (
              <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
            ))}
          </ol>
        </FadeInSection>

        <FadeInSection delay={0.15}>
          <h3 className="text-xl font-bold font-heading mb-4">Book Chapters</h3>
          <ol className="list-decimal list-inside space-y-3">
            {bookChapters.map((p, i) => (
              <li key={i} className="text-sm leading-relaxed text-foreground/90 font-body">{p}</li>
            ))}
          </ol>
        </FadeInSection>
      </div>
    </div>
  </section>
);

export default PublicationsSection;
