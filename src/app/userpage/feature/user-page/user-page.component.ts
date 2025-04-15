import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import {TranslatePipe} from '@ngx-translate/core';
import {ShipCardComponent} from "../UserPage/ship-card/ship-card.component";
import { ProfileService } from '../../../shared/services/profile.service';
import { Profile } from '../../../shared/models/profile-model';

@Component({
  selector: 'app-user-page',
    imports: [
        TranslatePipe,
        ShipCardComponent
    ],
  templateUrl: './user-page.component.html',
  styleUrl: './user-page.component.scss'
})
export class UserPageComponent implements OnInit {
  private profileService = inject(ProfileService);
  private destroyRef = inject(DestroyRef);
  protected profile: Profile | null = this.profileService.getProfile()();

  ngOnInit() {
    const subscription = this.profileService.loadProfile()
      .subscribe({
        next: profile => {
          this.profile = profile;
          console.log(profile);
        }
      })

    this.destroyRef.onDestroy(()=>subscription.unsubscribe());
  }
}
