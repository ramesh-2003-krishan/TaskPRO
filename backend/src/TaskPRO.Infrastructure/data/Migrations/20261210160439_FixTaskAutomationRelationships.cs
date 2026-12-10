using System;
using Microsoft.EntityFrameworkCore.Migrations;
using Npgsql.EntityFrameworkCore.PostgreSQL.Metadata;

#nullable disable

namespace TaskPRO.Infrastructure.Data.Migrations
{
    /// <inheritdoc />
    public partial class FixTaskAutomationRelationships : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<DateTime>(
                name: "UpdatedAt",
                table: "TaskAttachments",
                type: "timestamp with time zone",
                nullable: false,
                defaultValueSql: "CURRENT_TIMESTAMP");

            migrationBuilder.AddColumn<DateTime>(
                name: "UploadedAt",
                table: "TaskAttachments",
                type: "timestamp with time zone",
                nullable: false,
                defaultValueSql: "CURRENT_TIMESTAMP");

            migrationBuilder.Sql(
                """ALTER TABLE "ActivityLogs" ALTER COLUMN "EntityId" TYPE text USING "EntityId"::text;""");

            migrationBuilder.CreateTable(
                name: "TaskAutomations",
                columns: table => new
                {
                    Id = table.Column<int>(type: "integer", nullable: false)
                        .Annotation("Npgsql:ValueGenerationStrategy", NpgsqlValueGenerationStrategy.IdentityByDefaultColumn),
                    TaskItemId = table.Column<int>(type: "integer", nullable: false),
                    Enabled = table.Column<bool>(type: "boolean", nullable: false),
                    Instructions = table.Column<string>(type: "text", nullable: false),
                    WaitMinutes = table.Column<int>(type: "integer", nullable: false),
                    ReminderSentAt = table.Column<DateTime>(type: "timestamp with time zone", nullable: true),
                    ReminderNotificationId = table.Column<int>(type: "integer", nullable: true),
                    Status = table.Column<string>(type: "text", nullable: false),
                    ErrorMessage = table.Column<string>(type: "text", nullable: true),
                    DraftAttachmentId = table.Column<int>(type: "integer", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_TaskAutomations", x => x.Id);
                    table.ForeignKey(
                        name: "FK_TaskAutomations_Tasks_TaskItemId",
                        column: x => x.TaskItemId,
                        principalTable: "Tasks",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_TaskAutomations_TaskItemId",
                table: "TaskAutomations",
                column: "TaskItemId",
                unique: true);

        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "TaskAutomations");

            migrationBuilder.DropColumn(
                name: "UpdatedAt",
                table: "TaskAttachments");

            migrationBuilder.DropColumn(
                name: "UploadedAt",
                table: "TaskAttachments");

            migrationBuilder.Sql(
                """ALTER TABLE "ActivityLogs" ALTER COLUMN "EntityId" TYPE integer USING "EntityId"::integer;""");
        }
    }
}
