<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
{
    Schema::table('produks', function (Blueprint $table) {
        // Menambahkan kolom user_id setelah kolom id
        $table->foreignId('user_id')->after('id')->constrained()->onDelete('cascade');
    });
}

public function down(): void
{
    Schema::table('produks', function (Blueprint $table) {
        // Menghapus relasi dan kolom jika migrasi dibatalkan
        $table->dropForeign(['user_id']);
        $table->dropColumn('user_id');
    });
}
};
