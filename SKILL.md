---
name: carte-decision
description: Utiliser quand une décision engage la suite d'un projet (options aux suites vraiment différentes, coûteuses à défaire), quand l'utilisateur doit valider un design, une spec ou un plan, ou quand il doit exécuter une action en plusieurs étapes (commandes, compte à créer, réglage sur un site). Aussi quand il dit ne pas comprendre une question ou demande « où on en est ». Pas pour les petites décisions ni les questions qui tiennent en quelques lignes.
---

# Carte : quand l'utilisateur doit vraiment décider ou agir

Une carte coûte du temps et des tokens : elle ne sert que quand la lecture en prose lui ferait
remonter le fil ou redemander. Le moteur `carte.js` est hébergé : Claude ne rédige que les données.
La carte s'affiche en français.

## D'abord : carte ou texte ?

**Carte** seulement si au moins une condition est vraie :
1. **Choix qui engage** : 2-3 options aux conséquences différentes, et changer d'avis plus tard
   obligerait à refaire du travail (structure de l'app, données, outil central, coût récurrent).
2. **Validation d'un livrable** : design, spec, plan, avant de bâtir dessus.
3. **Action en plusieurs étapes** : ≥ 2 gestes de sa part (commandes, compte, clé, réglage sur un site).

**Sinon, texte**, dans cet ordre de préférence :
- **Décider soi-même** quand une option par défaut raisonnable existe et se défait facilement :
  le dire en une ligne (« Je mets le bouton en haut ; dis-moi si tu le veux ailleurs. ») et continuer.
- **Question courte** quand seule sa préférence compte : une phrase, avec la recommandation
  (« Tri par date ou par nom ? Je propose par date. »).
- **Un seul geste** (une commande, un clic) : la consigne en une ligne, avec la commande dans un bloc
  ```bash.
- **Rappel sans réponse attendue** (« bon moment pour `/clear` ») : une ligne.

Le texte suit les mêmes règles de vocabulaire que la carte (voir « Écrire dans ses mots »).
Une carte par arrêt au maximum, jamais plusieurs à la suite.

## Choisir la taille : la plus petite qui suffit

| Format | Quand | Champs des options |
|---|---|---|
| **Légère** (par défaut) | Choix qui engage mais dont les options se comparent en une ligne chacune | `effet` : 1 ligne, ce que ça change pour lui + le coût si notable |
| **Complète** | Le choix façonne plusieurs écrans ou fonctionnalités, ou serait coûteux à défaire plus tard | `verras`, `effort` (1-3), `cout`, `ouvre`, `ferme` |
| **Validation** | Approuver une section de design, une spec, un plan | pas d'options ; `apercu` : ≤ 5 points |
| **Action** | l'utilisateur doit faire quelque chose que Claude ne peut pas faire : commande hors de portée, compte, site, appareil | pas d'options ; `action`, `etapes`, `champs` (voir plus bas) |

Test pour la complète : « si on change d'avis dans un mois, faut-il refaire du travail déjà fait ? »
Si oui, la carte est complète. Si non, elle est légère. Une carte légère n'a ni `pourquoi` ni `ensuite`,
sauf si la question est incompréhensible sans eux.

## Les données

```js
{ "phase": 1,   // 0 Idée · 1 Conception · 2 Plan · 3 Construction · 4 Vérification · 5 Livraison
  "decisions": [{"phase": 0, "quoi": "≤ 50 car.", "pourquoi": "≤ 90 car."}],  // TOUTES depuis le début
  "fait": ["≤ 3, seulement si du travail a eu lieu depuis la dernière carte"],
  "question": "une seule, ≤ 120 car., répondable sans lire le reste",
  "pourquoi": "complète : ce qui bloque sans réponse",
  "options": [{"id": "A", "titre": "≤ 40 car.", "effet": "…", "reco": true}],   // 2-3 options, une seule reco
  "apercu": ["validation seulement"],
  "ensuite": "complète : ce que je fais dès sa réponse",
  "lexique": [{"terme": "lot", "def": "un achat précis d'un produit, avec sa date"}] }  // ≤ 3, si inévitable
```

Carte d'action (à la place de `question` / `options` / `apercu`) :

```js
  "action": "Publier l'affichage des cartes sur GitHub",       // ce qu'il accomplit, verbe d'abord
  "champs": [{"id": "pseudo", "label": "Ton pseudo GitHub", "exemple": "camille-dev"}],  // ce qu'il doit me renvoyer
  "etapes": [{"ou": "github.com/new", "faire": "…", "voir": "une page « Quick setup »"},
             {"faire": "…", "cmd": "git remote add origin git@github.com:{pseudo}/x.git", "voir": "« [new tag] v1 -> v1 »"}]
```

- **Une étape = un geste**, dans l'ordre : un site précis (URL dans `ou`) et le libellé exact du bouton, ou
  **une** commande (`cmd`, bouton Copier). Chaque étape dit ce qu'il doit voir quand ça a marché (`voir`).
- Toute valeur que seul l'utilisateur connaît devient un `champ`, et `{id}` dans les commandes se remplit en direct :
  jamais de « remplace `<ton-pseudo>` » à faire à la main. « C'est fait » m'envoie les champs.
- Commandes complètes et exécutables telles quelles (chemins absolus, `cd` inclus). Avant, Claude vérifie
  en lecture seule ce qu'il peut pour choisir la bonne méthode : outil installé, et accès qui **fonctionne**
  (une clé présente n'est pas une clé acceptée : `ssh -T -o BatchMode=yes git@github.com`).
- Ce qu'il doit coller sur un site et qui n'est pas secret (clé publique, adresse, identifiant) : le
  lire soi-même et le mettre tel quel dans `cmd` de l'étape du site (bouton Copier). Jamais une
  commande qui remplit le presse-papiers : le bouton Copier de la carte l'écraserait.
- Toute valeur à taper telle quelle (un nom, un réglage) est entre « » dans `faire`, jamais suivie
  d'une ponctuation qui pourrait en faire partie : « Title : « Portable » », pas « Title : Portable. ».
- Une réponse qui ressemble à une erreur mais signifie le succès (« does not provide shell access ») :
  le dire dans `voir`, pour qu'il ne s'inquiète pas.
- Mots de passe, jetons, clés privées : jamais dans un `champ`. L'étape lui dit où les coller lui-même.
- « Je bloque » m'envoie la première étape non cochée : reprendre à partir de celle-là, en carte.

Omettre tout champ vide : chaque caractère est recopié à chaque carte. `decisions` = la liste de la carte
précédente plus la dernière réponse ; elle s'affiche repliée sous la frise.

## Écrire dans ses mots

Chaque phrase parle de ce que l'utilisateur **voit ou fait** (« ta liste affiche une seule ligne Yaourts : 6 »),
ou reprend un mot qu'il a employé lui-même. Le fonctionnement interne se raconte par son effet visible.
Un terme inévitable va au `lexique`, et la phrase reste claire sans lui. Noms de variables, tables,
fichiers ou fonctions : jamais, même entre guillemets.

## Procédure

1. `show_widget` (outil `visualize` ; son `read_me` une fois par session), `title` = `carte_<sujet>`,
   avec exactement ce code, où seul l'objet de données change :
   ```html
   <h2 class="sr-only">Carte de décision</h2><div id="cd" class="cd"></div><script src="https://cdn.jsdelivr.net/gh/MAt1l0rd/carte-decision@df6efd9f52c7562471f09c396c9845c310bd1abf/carte.js"></script><script>(window.carte||(d=>document.getElementById("cd").textContent="Carte indisponible : "+(d.question||d.action)))({…données…})</script>
   ```
   Le moteur est `carte.js`, publié sur GitHub et servi par jsDelivr. Si l'utilisateur signale
   « Carte indisponible » : lire le `carte.js` voisin de ce fichier s'il a été copié, puis l'insérer dans un `<script>` à la place du `src`.
2. Autour de l'appel : **une ligne de texte au maximum**. Puis s'arrêter et attendre. Pas
   d'`AskUserQuestion` en plus : les boutons envoient son choix, et sa **précision** éventuelle
   (barre de texte) y est jointe sous la forme « Je choisis B : … Précision : … ».
3. Réponse reçue, dans un projet avec un dossier : ajouter `AAAA-MM-JJ · phase · décision · raison` à
   `docs/decisions.md`. Ce journal reconstruit `decisions` après un `/clear`.

**Modifier le moteur** : publier sa propre copie de `carte.js`, puis remplacer l'adresse ci-dessus. La figer sur
l'empreinte d'un commit, pas sur un tag : jsDelivr sert une empreinte tout de suite, et elle ne change jamais.

Pendant le cadrage d'un projet, la plupart des questions restent courtes, en texte ; seules celles qui
engagent la structure de l'app deviennent une carte. Le design complet, la spec et le plan se valident
par une carte de validation.

**Sans `show_widget`** (terminal) : même ordre en markdown, sous la forme d'une ligne de frise
(`✓ Idée › ● Conception › ○ Plan …`), puis la question en gras, puis les options en liste
`A · titre : effet`, la recommandation marquée ★. Action : étapes numérotées, une commande par bloc ```bash, et « ✓ tu dois voir : … » sous chacune.

## Erreurs fréquentes

| Erreur | Correction |
|---|---|
| Carte complète pour un choix réversible | Carte légère : 1 ligne d'effet par option |
| Deux questions dans une carte | Une carte, une question |
| « Ouvre / ferme » vagues (« plus flexible ») | Nommer la fonctionnalité future concernée |
| `decisions` repartie de zéro | Recopier la liste précédente, puis ajouter |
| Paragraphe d'explication avant la carte | Le mettre dans `pourquoi` ou `effet` |
