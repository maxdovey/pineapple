---
layout: static
title: Collaborators
permalink: /collaborators/
---

<body class="collaborators">

<p class="collaborator-wrapper hidden">Collaborator: <span class="collaborator-name"></span></p>

<ul class="projects-list">
    {% for post in site.posts %}
    <li id="_{{ post.id }}" class="hidden">
        <a href="{{ post.url }}">
            <div class="img-wrapper">
                <img src="{{ post.project.logo | prepend: site.baseurl }}" />
            </div>
            <span class="h2">{{ post.project.type }}</span>
            <h3>{{ post.project.title }}</h3>
            <h2>{{ post.meta.keywords }}</h2>
        </a>
        <ul class="collaborator-items comma-separated">
        {% for collaboratorItem in post.project.collaborators  %}
            <li><a href="/collaborators#{{ collaboratorItem | slugify }}" class="collaborator-item__link">{{ collaboratorItem }}</a></li>
        {% endfor %}
        </ul>
    </li>
    {% endfor %}
</ul>

<script type="text/javascript" src="{{ '/assets/scripts/collaborators.js' | prepend: site.baseurl }}"></script>

</body>