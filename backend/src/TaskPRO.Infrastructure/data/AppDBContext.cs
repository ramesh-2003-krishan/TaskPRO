using System.Diagnostics;
using Microsoft.EntityFrameworkCore;
using TaskPRO.Domain.entities;
using TaskPRO.Domain.enums;
using TaskPRO.Application.features.Users.Interfaces;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace TaskPRO.Infrastructure.Data;

public class AppDBContext : DbContext, IAppDbContext
{
    public AppDBContext(DbContextOptions<AppDBContext> options)
        : base(options)
    {
    }

    public DbSet<User> Users { get; set; }
    public DbSet<Role> Roles { get; set; }
    public DbSet<TaskItem> Tasks { get; set; }
    public DbSet<RefreshToken> RefreshTokens { get; set; }
    public DbSet<Project> Projects { get; set; }
    public DbSet<ProjectMember> ProjectMembers { get; set; }
    public DbSet<TaskComment> TaskComments { get; set; }
    public DbSet<TaskAttachment> TaskAttachments { get; set; }
    public DbSet<Notification> Notifications { get; set; }
    public DbSet<ActivityLog> ActivityLogs { get; set; }
    public DbSet<SubTask> SubTasks { get; set; }
    public DbSet<TaskAutomation> TaskAutomations { get; set; }
   
   


    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);

        modelBuilder.ApplyConfigurationsFromAssembly(typeof(AppDBContext).Assembly);

        modelBuilder.Entity<Role>()
            .Property(r => r.Name)
            .HasConversion<String>();

        modelBuilder.Entity<TaskItem>()
            .Property(t => t.Status)
            .HasConversion<String>();

        modelBuilder.Entity<TaskItem>()
            .Property(t => t.Priority)
            .HasConversion<String>();

        modelBuilder.Entity<TaskItem>()
            .HasMany(t => t.Comments)
            .WithOne(c => c.TaskItem)
            .HasForeignKey(c => c.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TaskItem>()
            .HasMany<User>()
            .WithMany()
            .UsingEntity<Dictionary<string, object>>(
                "TaskItemUser",
                j => j.HasOne<User>().WithMany().HasForeignKey("UserId").OnDelete(DeleteBehavior.Cascade),
                j => j.HasOne<TaskItem>().WithMany().HasForeignKey("TaskItemId").OnDelete(DeleteBehavior.Cascade)
            );

        modelBuilder.Entity<TaskItem>()
            .HasOne<User>()
            .WithMany()
            .HasForeignKey(t => t.CreatedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<TaskItem>()
            .Property(task => task.ProjectId)
            .HasColumnName("projectId");

        modelBuilder.Entity<TaskItem>()
            .HasOne(task => task.project)
            .WithMany(project => project.Tasks)
            .HasForeignKey(task => task.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<User>()
            .Property(u => u.Name)
            .HasConversion<String>();

        modelBuilder.Entity<Project>(entity=>
        {
            entity.HasKey(p=>p.Id);

            entity.Property(p=>p.Role)
            .HasConversion<String>();

            entity.Property(p=>p.Status)
            .HasConversion<string>();

        });
            

        modelBuilder.Entity<ProjectMember>(entity=>
        {
            entity.HasKey(pm => pm.Id);

            entity.HasOne(pm => pm.Project)
            .WithMany(p => p.ProjectMembers)
            .HasForeignKey(pm => pm.ProjectId)
            .OnDelete(DeleteBehavior.Cascade);

            entity.HasOne(pm => pm.User)
            .WithMany(u => u.ProjectMembers)
            .HasForeignKey(pm => pm.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        });

        modelBuilder.Entity<Notification>()
            .Property(n => n.Type)
            .HasConversion<String>();

        modelBuilder.Entity<TaskAttachment>()
            .HasOne(ta => ta.TaskItem)
            .WithMany(t => t.Attachments)
            .HasForeignKey(ta => ta.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TaskComment>()
            .HasOne(tc => tc.TaskItem)
            .WithMany(t => t.Comments)
            .HasForeignKey(tc => tc.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<ActivityLog>()
            .HasOne(al => al.User)
            .WithMany()
            .HasForeignKey(al => al.UserId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<SubTask>()
            .HasOne(st => st.TaskItem)
            .WithMany(t => t.SubTasks)
            .HasForeignKey(st => st.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade);

        modelBuilder.Entity<TaskAttachment>()
            .HasOne(ta => ta.UploadedBy)
            .WithMany()
            .HasForeignKey(ta => ta.UploadedByUserId)
            .OnDelete(DeleteBehavior.Restrict);

        modelBuilder.Entity<TaskAutomation>()
            .HasOne(automation => automation.TaskItem)
            .WithOne()
            .HasForeignKey<TaskAutomation>(ta => ta.TaskItemId)
            .OnDelete(DeleteBehavior.Cascade);


        modelBuilder.Entity<ActivityLog>().HasIndex(al => new { al.UserId, al.Entity, al.EntityId, al.Action, al.ProjectId }).IsUnique(false);
        modelBuilder.Entity<Notification>().HasIndex(n => new { n.UserId, n.IsRead }).IsUnique(false);

    }


}
