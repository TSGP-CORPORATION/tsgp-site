// Insight articles. To publish a new one, add it to this list (newest first).
export const articles = [
  {
    slug: 'beyond-connectivity',
    photo: '/hero-4.jpeg',
    en: {
      title: 'Beyond Connectivity: Rethinking How Business Systems Should Work in an Offline World',
      tags: 'Technology · Software Architecture · Digital Transformation',
      summary: 'Business operations should not stop just because the internet connection does.',
      lead: 'In many organizations, digital operations still depend heavily on a continuous internet connection. When it becomes unstable, sales, inventory updates, transactions and access to essential information can be disrupted. But should an organization’s ability to operate depend entirely on the availability of the internet? We believe it shouldn’t.',
      sections: [
        { heading: 'The connectivity assumption', paragraphs: [
          'Many cloud applications assume that the network is always there. Every click travels to a distant server and waits for an answer. Where connectivity is stable, this works well.',
          'Where it is not, the software becomes a bottleneck. A cashier cannot record a sale, a storekeeper cannot check stock, and staff go back to paper, then type everything again later.',
        ] },
        { heading: 'A different architectural approach', paragraphs: [
          'Offline-first systems treat the local device, or a computer on the premises, as the first place where work happens. An action is saved locally, confirmed immediately and sent to the central system afterwards.',
          'Offline-first does not mean doing without the internet. It means the system can operate on its own and synchronize intelligently when the connection returns.',
        ] },
        { heading: 'Local autonomy, centralized visibility', paragraphs: [
          'Each shop, restaurant or warehouse can keep working independently. When connectivity is available, its data reaches the central system, where managers see the whole organization.',
          'What they see is only as recent as the last synchronization, so a good system says clearly when each location was last updated.',
        ] },
        { heading: 'Synchronization is more than sending data', paragraphs: [
          'The difficult part begins when two places change related information while apart. Reliable synchronization has to address several questions.',
        ], points: [
          'Background synchronization: send pending work automatically, without interrupting the user.',
          'No duplicates: a message sent twice must not record a sale twice.',
          'Conflict resolution: decide in advance which change wins, and when a person must decide.',
          'Data consistency: keep records such as stock and payments accurate across locations.',
          'Recovery: resume safely after a power cut, a crash or a half-finished transfer.',
        ] },
        { heading: 'Business impact', paragraphs: [
          'For retail stores, restaurants, warehouses and multi-location organizations, the benefit is continuity: customers are served and records are kept during an outage.',
          'There are trade-offs. Offline-first systems take more care to design and test, data stored locally must be protected, and some actions, such as confirming an online payment, still need a connection.',
        ] },
        { heading: 'The future of business software', paragraphs: [
          'Digital transformation is only reliable when it accounts for the environments in which organizations actually operate. That includes unstable networks and power interruptions.',
        ] },
      ],
      quote: 'The future of business software should not be defined by how well systems work when everything is connected, but by how reliably they continue working when connectivity is no longer guaranteed.',
      closing: 'At TSGP CORPORATION, we believe connectivity should enhance business operations, not determine whether they can happen. Through resilient, offline-first architecture, we are exploring a different approach to building digital systems: one where local operations remain dependable and centralized intelligence is maintained through reliable synchronization.',
    },
    fr: {
      title: 'Au-delà de la connexion : repenser les systèmes d’entreprise dans un monde hors ligne',
      tags: 'Technologie · Architecture logicielle · Transformation digitale',
      summary: 'L’activité d’une entreprise ne devrait pas s’arrêter parce que la connexion internet s’arrête.',
      lead: 'Dans de nombreuses organisations, les opérations numériques dépendent encore fortement d’une connexion internet continue. Lorsqu’elle devient instable, les ventes, les mises à jour de stock, les transactions et l’accès aux informations essentielles peuvent être perturbés. Mais la capacité d’une organisation à travailler doit-elle dépendre entièrement d’internet ? Nous pensons que non.',
      sections: [
        { heading: 'L’hypothèse de la connexion permanente', paragraphs: [
          'Beaucoup d’applications cloud supposent que le réseau est toujours là. Chaque clic part vers un serveur distant et attend une réponse. Là où la connexion est stable, cela fonctionne bien.',
          'Là où elle ne l’est pas, le logiciel devient un frein. Le caissier ne peut pas enregistrer une vente, le magasinier ne peut pas vérifier le stock, et l’équipe revient au papier avant de tout ressaisir plus tard.',
        ] },
        { heading: 'Une autre approche d’architecture', paragraphs: [
          'Les systèmes « hors ligne d’abord » font de l’appareil local, ou d’un ordinateur sur place, le premier lieu de travail. Une action est enregistrée localement, confirmée immédiatement, puis envoyée au système central.',
          'Hors ligne d’abord ne veut pas dire se passer d’internet. Cela veut dire que le système fonctionne de façon autonome et se synchronise intelligemment au retour de la connexion.',
        ] },
        { heading: 'Autonomie locale, visibilité centralisée', paragraphs: [
          'Chaque boutique, restaurant ou entrepôt peut continuer à travailler seul. Quand la connexion est disponible, ses données rejoignent le système central, où les responsables voient toute l’organisation.',
          'Ce qu’ils voient date de la dernière synchronisation : un bon système indique donc clairement quand chaque site a été mis à jour.',
        ] },
        { heading: 'Synchroniser, ce n’est pas seulement envoyer des données', paragraphs: [
          'La difficulté commence quand deux sites modifient des informations liées sans être connectés. Une synchronisation fiable doit répondre à plusieurs questions.',
        ], points: [
          'Synchronisation en arrière-plan : envoyer le travail en attente sans interrompre l’utilisateur.',
          'Pas de doublons : un message envoyé deux fois ne doit pas enregistrer deux ventes.',
          'Résolution des conflits : décider à l’avance quelle modification l’emporte, et quand une personne doit trancher.',
          'Cohérence des données : garder les stocks et les paiements exacts entre les sites.',
          'Reprise : repartir sans risque après une coupure de courant, un plantage ou un transfert interrompu.',
        ] },
        { heading: 'L’impact pour l’entreprise', paragraphs: [
          'Pour les commerces, restaurants, entrepôts et organisations à plusieurs sites, le bénéfice est la continuité : les clients sont servis et les données enregistrées pendant une coupure.',
          'Il y a des compromis. Ces systèmes demandent plus de soin à la conception et aux tests, les données locales doivent être protégées, et certaines actions, comme confirmer un paiement en ligne, exigent toujours une connexion.',
        ] },
        { heading: 'L’avenir des logiciels d’entreprise', paragraphs: [
          'La transformation digitale n’est fiable que si elle tient compte des environnements où les organisations travaillent réellement, avec des réseaux instables et des coupures de courant.',
        ] },
      ],
      quote: 'L’avenir des logiciels d’entreprise ne devrait pas se mesurer à leur fonctionnement quand tout est connecté, mais à leur fiabilité quand la connexion n’est plus garantie.',
      closing: 'Chez TSGP CORPORATION, nous pensons que la connexion doit améliorer les opérations, et non décider si elles peuvent avoir lieu. Avec une architecture résiliente et hors ligne d’abord, nous explorons une autre façon de construire les systèmes numériques : des opérations locales fiables et une vision centralisée maintenue par une synchronisation solide.',
    },
  },
]