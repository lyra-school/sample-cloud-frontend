import { CommonModule } from '@angular/common';
import { ChangeDetectorRef, Component } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { ContributionService } from '../../services/contribution-service';
import { ImageService } from '../../services/image-service';
import { PresignUploadRequest } from '../../interfaces/presign-request';

@Component({
  selector: 'app-new-contribution',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './new-contribution.html',
  styleUrl: './new-contribution.css',
})
export class NewContribution {
  selectedImage?: string;
  selectedFileName?: string;
  file?: any;
  textDescription = new FormControl('');
  currentPage = new FormControl('');

  constructor(private contribService: ContributionService, private imageService: ImageService, private detector: ChangeDetectorRef) { }

    onFileSelected(event: Event) {
    const input = event.target as HTMLInputElement;

    if (input.files && input.files.length > 0) {
      this.file = input.files[0];
      this.selectedFileName = this.file.name;
      const reader = new FileReader();
      reader.onload = () => {
        this.selectedImage = reader.result as string;
      };

      reader.readAsDataURL(this.file);
    }
  }

  submit() {
    if (this.selectedFileName == undefined || this.textDescription.value == null || this.currentPage.value == null || Number(this.currentPage.value) == 0) {
      return;
    }
    let presignData: PresignUploadRequest = { filename: this.selectedFileName };

    this.imageService.getPresignedUploadUrl(presignData).subscribe(response => {
      if (this.file == undefined) {
        return;
      }

      let formData = new FormData();

      Object.entries(response.upload.fields).forEach(([key, value]) => {
        formData.append(key, value as string);
      });

      formData.append('file', this.file);
    })
  }
}
