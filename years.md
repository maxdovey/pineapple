---
layout: static
title: Years
permalink: /years/
---

<body class="years">

<p class="year-wrapper hidden">Year: <span class="year-name"></span></p>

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
        <ul class="tag-items">
        {% for tagItem in post.tags %}
            <li><a href="/tags#{{ tagItem }}" class="tag-item__link capital-case">{{ tagItem }}</a></li>
        {% endfor %}
        </ul>
        <ul class="year-items">
        {% for yearItem in post.agency.years %}
            <li><a href="/years#{{ yearItem }}" class="year-item__link">{{ yearItem }}</a></li>
        {% endfor %}
        </ul>
    </li>
    {% endfor %}
</ul>

<script type="text/javascript" src="{{ '/assets/scripts/years.js' | prepend: site.baseurl }}"></script>

</body>