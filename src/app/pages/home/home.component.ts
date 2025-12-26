import { Component } from '@angular/core';

@Component({
  standalone: true,
  template: `
    <div class="card">
      <h2>Welcome</h2>
      <p>This is a lightweight Angular demo app for ChangeReview dashboards and PR scenarios.</p>
      <ul>
        <li>Simple routing</li>
        <li>Placeholder feature pages</li>
        <li>Ready for realistic PRs (refactors, routing changes, API contract updates)</li>
      </ul>
    </div>
  `,
})
export class HomeComponent {}
