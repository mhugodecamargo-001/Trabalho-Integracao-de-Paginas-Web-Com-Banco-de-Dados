import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { ControleEditoraService } from './app/controle-editora.service';
import { ControleLivrosService } from './app/controle-livros.service';

bootstrapApplication(AppComponent, {
  providers: [
    provideRouter(routes),
    ControleEditoraService,
    ControleLivrosService,
  ],
}).catch((err) => console.error(err));
