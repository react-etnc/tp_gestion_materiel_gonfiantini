// export permet à d’autres fichiers d’importer ce type par son nom.
// Le trait vertical | signifie « ou ». Une demande peut avoir le statut 'pending'
// (en attente) ou 'done' (traitée). Le texte du badge en français sera choisi dans la carte.
export type RequestStatus = 'pending' | 'done'
// Permet d'avoir le type de trie pour les requêtes
export type TypesSortRequest = 'asc' | 'desc'
// MaterialRequest décrit la forme d’une demande. Après chaque nom, le type attendu.
export type MaterialRequest = {
  id: number              // Numéro stable qui distingue aussi deux demandes du même matériel.
  item: string            // Nom du matériel affiché dans la carte.
  status: RequestStatus   // L’une des deux valeurs autorisées ci-dessus.
}

// MaterialRequest[] désigne un tableau de demandes. Les crochets entourent la liste,
// les accolades regroupent les propriétés d’une seule demande.
export const initialRequests: MaterialRequest[] = [
  { id: 1, item: 'Câble HDMI', status: 'pending' },
  { id: 2, item: 'Clavier USB', status: 'pending' },
  { id: 3, item: 'Casque audio', status: 'done' },
]
