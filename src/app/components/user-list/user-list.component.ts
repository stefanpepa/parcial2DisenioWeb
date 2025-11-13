import { Component, OnInit } from '@angular/core'
import { User } from '../../models/user/user.module'
import { UserServicesService } from '../../services/user-services.service'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'

@Component({
  selector: 'app-user-list',
  templateUrl: './user-list.component.html',
  styleUrls: ['./user-list.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule]
})

export class UserListComponent implements OnInit {
  users: User[] = []
  user: User = new User()
  userToEdit: User = new User()

  constructor(private userService: UserServicesService) { }

  ngOnInit(): void {
    this.getUsers()
  }

  getUsers(): void {
    this.userService.getUsers().subscribe({
      next: (response: User[]) => this.users = response,
      error: (err: any) => console.error(err)
    })
  }

  clearForm(): void {
    this.userToEdit = new User()
  }

  save(): void {
    if (!this.userToEdit.userName.trim() || !this.userToEdit.name.trim()) {
      alert("No puede haber campos vacíos")
      return
    }

    this.userService.save(this.userToEdit).subscribe({
      next: (response: User) => {
        this.users.push(response)
        this.userToEdit = new User()
      },
      error: (err) => console.error(err)
    })
  }

  editUser(user: User): void {
    this.userToEdit = { ...user }
  }

  update(): void {
    if (!this.userToEdit.userName.trim() || !this.userToEdit.name.trim()) {
      alert('No puede haber campos vacíos')
      return
    }

    this.userService.update(this.userToEdit.id, this.userToEdit).subscribe({
      next: (userToEdit: User) => {
        const index = this.users.findIndex(u => u.id === userToEdit.id)
        if (index !== -1) {
          this.users[index] = userToEdit
        }
      },
      error: (err) => {
        console.error('Error al actualizar usuario', err)
      },
    })
  }


  delete(id: number): void {
    if (confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      this.userService.delete(id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== id)
          alert('Usuario eliminado correctamente')
        },
        error: (err) => console.error(err)
      })
    }
  }
}
