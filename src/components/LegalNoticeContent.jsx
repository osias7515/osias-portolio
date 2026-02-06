const LegalNoticeContent = () => {
  return (
    <div className="prose max-w-none scrollbar-hide">
      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          1. Éditeur du site
        </h2>
        <p className="text-gray-700 mb-2">Manséaa Osias KINSOU</p>
        <p className="text-gray-700 mb-2">
          Étudiant en Licence Professionnelle
        </p>
        <p className="text-gray-700 mb-2">UATM GASA</p>
        <p className="text-gray-700 mb-4">Cotonou, Bénin</p>
        <p className="text-gray-700">
          Email:{" "}
          <a
            href="mailto:osiaskinsou@gmail.com"
            className="text-blue-600 hover:underline"
          >
            osiaskinsou@gmail.com
          </a>
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          2. Hébergement
        </h2>
        <p className="text-gray-700 mb-2">
          Ce site est hébergé sur{" "}
          <a
            href="https://vercel.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:underline"
          >
            Vercel
          </a>
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          3. Propriété intellectuelle
        </h2>
        <p className="text-gray-700 mb-4">
          L'ensemble des éléments constituant le présent site (textes, images,
          logos, vidéos, sons, etc.) est la propriété exclusive de Manséaa Osias
          KINSOU ou de ses partenaires. Toute reproduction, représentation,
          utilisation ou adaptation, sous quelque forme que ce soit, de tout ou
          partie des éléments du site sans l'accord préalable et écrit de
          l'éditeur est strictement interdite et constituerait un acte de
          contrefaçon sanctionné par les articles L.335-2 et suivants du Code de
          la propriété intellectuelle.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          4. Responsabilité
        </h2>
        <p className="text-gray-700 mb-4">
          Malgré tout le soin apporté à la réalisation de ce site et à son
          actualisation régulière, des erreurs peuvent s'être glissées dans les
          informations et/ou documents présents. L'utilisateur du site reconnaît
          utiliser ces informations sous sa responsabilité exclusive.
        </p>
        <p className="text-gray-700">
          L'éditeur ne peut être tenu pour responsable des dommages directs ou
          indirects qui pourraient résulter de l'accès ou de l'utilisation du
          site, y compris l'inaccessibilité, les pertes de données,
          détériorations, destructions ou virus qui pourraient affecter
          l'équipement informatique de l'utilisateur.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          5. Liens hypertextes
        </h2>
        <p className="text-gray-700 mb-4">
          Le site peut contenir des liens hypertextes vers d'autres sites sur
          Internet. L'éditeur ne peut exercer aucun contrôle sur ces sites et
          décline toute responsabilité quant à leur contenu.
        </p>
      </section>

      <section className="mb-8">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          6. Droit applicable et juridiction compétente
        </h2>
        <p className="text-gray-700 mb-4">
          Les présentes mentions légales sont soumises au droit béninois. En cas
          de litige, les tribunaux béninois seront seuls compétents.
        </p>
      </section>

      <section>
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          7. Crédits
        </h2>
        <p className="text-gray-700 mb-2">
          Création du site : Manséaa Osias KINSOU
        </p>
      </section>
    </div>
  );
};

export default LegalNoticeContent;
