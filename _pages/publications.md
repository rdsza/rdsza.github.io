---
layout: archive
title: "Publications"
permalink: /publications/
author_profile: true
---

{% if site.author.googlescholar %}
You can also find my articles on [my Google Scholar profile]({{ site.author.googlescholar }}).
{% endif %}

{% include base_path %}

## Methods — Machine Learning & Computation

*Method-development papers in manifold learning, spectral methods, and matched-filter detection for cryo-EM and related scientific imaging.*

{% assign methods_pubs = site.publications | where: "category", "methods" | sort: "date" | reverse %}
{% for post in methods_pubs %}
  {% include archive-single.html %}
{% endfor %}

## Selected Applications

*Collaborative work where computational and modeling contributions enabled domain-science results (Science, Nature Communications).*

{% assign applications_pubs = site.publications | where: "category", "applications" | sort: "date" | reverse %}
{% for post in applications_pubs %}
  {% include archive-single.html %}
{% endfor %}

## Earlier Work — Ultrafast Dynamics & Photochemistry

*Ph.D.-era publications on ab initio quantum chemistry and ultrafast molecular dynamics.*

{% assign earlier_pubs = site.publications | where: "category", "earlier" | sort: "date" | reverse %}
{% for post in earlier_pubs %}
  {% include archive-single.html %}
{% endfor %}
