---
titre: "API REST sécurisée pour une start-up de voyages sur mesure"
titreCourt: "API REST « Voyages sur mesure »"
description: "Fiche de réalisation : conception d'une API REST sécurisée avec Symfony 7.4, API Platform, Doctrine, MySQL et JWT pour une start-up de voyages sur mesure (projet BTS SIO, 2e année)."
resume: "Pour la future application web d'une start-up de voyages sur mesure, j'ai conçu une API REST sécurisée avec Symfony et API Platform, en corrigeant la base de données existante sans casser le site."
contexte: formation
cadre: "BTS SIO, 2<sup>e</sup> année, Campus Ermitage 47 (Agen) · projet pour l'épreuve E6"
periode: { debut: "2026-11", fin: "2026-11" }
technologies: [Symfony 7.4, API Platform, Doctrine, MySQL, JWT, Postman, UML, GitHub Projects]
competences: [C4, C5, B2.1, B2.2, B2.3, B3.3, B3.5]
preuves: []
---

## Contexte

Une start-up qui organise des voyages sur mesure prépare une nouvelle application web. Elle dispose déjà d'un site et d'une base de données, qu'il faut faire évoluer.

## Besoin

Fournir une **API REST** sur laquelle s'appuiera la future application web, en sécurisant l'accès aux données et sans perturber le site existant.

## Solution

- Une API REST développée avec **Symfony 7.4** et **API Platform**, qui expose les ressources de l'application.
- Un accès aux données par l'ORM **Doctrine**, sur une base **MySQL**.
- Une authentification par jeton **JWT** pour sécuriser les appels à l'API.

## Étapes

1. **Analyse de la base existante** et repérage des points à corriger.
2. **Conception** : modèles MCD et MLD, diagrammes UML.
3. **Migration Doctrine** pour corriger la base sans casser le site en production.
4. **Développement** de l'API avec API Platform et mise en place de l'authentification JWT.
5. **Tests** des routes de l'API avec Postman.
6. **Suivi du projet** sur GitHub Projects : 27 tâches planifiées et suivies.
