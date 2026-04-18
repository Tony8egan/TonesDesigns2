import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { TileComponent } from './components/tile/tile.component';
import { TileGridComponent } from './components/tile-grid/tile-grid.component';
import { BioComponent } from './components/bio/bio.component';
import { ContactComponent } from './components/contact/contact.component';
import { HomeComponent } from './pages/home/home.component';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';

// Angular Material imports
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { AboutMeSectionComponent } from './components/about-me-section/about-me-section.component';
import { SkillBubbleComponent } from './components/skill-bubble/skill-bubble.component';
import { SkillBubbleGridComponent } from './components/skill-bubble-grid/skill-bubble-grid.component';

@NgModule({
  declarations: [
    AppComponent,
    TileComponent,
    TileGridComponent,
    BioComponent,
    ContactComponent,
    HomeComponent,
    AboutMeSectionComponent,
    SkillBubbleComponent,
    SkillBubbleGridComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatTooltipModule,
    MatIconModule,
    MatButtonModule,
    FontAwesomeModule   // 👈 ADD THIS LINE
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }