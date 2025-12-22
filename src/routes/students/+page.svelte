<script lang="ts">
  import type { PageData } from "./$types";

  let { data }: { data: PageData } = $props();
</script>

<h1>Students</h1>

<ul>
  {#each data.students as student (student.id)}
    <li>{student.first_name} {student.last_name} - {student.school_year}</li>
  {/each}
</ul>
